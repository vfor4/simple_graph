import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import { Arrow, Chip, fade, swap, type Tone } from './sceneKit'
import './HashMapScene.css'

type Key = 'apple' | 'pear' | 'kiwi'
type StoredKey = 'apple' | 'pear'

// Real values: String.hashCode(), then h ^ (h >>> 16), then 15 & hash.
const HASHES: Record<Key, { h: number; hash: number; index: number }> = {
  apple: { h: 93029210, hash: 93030097, index: 1 },
  pear: { h: 3436774, hash: 3436754, index: 2 },
  kiwi: { h: 3292336, hash: 3292290, index: 2 },
}

interface Frame {
  op: string
  key?: Key
  /** How many of the three computation rows are shown, and which one is current. */
  rows: 0 | 1 | 2 | 3
  current?: 1 | 2 | 3
  table: boolean
  bucket?: number
  nodes: Partial<Record<StoredKey, number>>
  changed?: StoredKey
  probe?: boolean
  result?: { text: string; tone: Tone }
}

// Steps follow the captions in src/content/animations/hashMap.ts.
const FRAMES: Frame[] = [
  { op: 'new HashMap<>()', rows: 0, table: false, nodes: {} },
  { op: 'put("apple", 3)', key: 'apple', rows: 0, table: true, nodes: {} },
  { op: 'put("apple", 3)', key: 'apple', rows: 1, current: 1, table: true, nodes: {} },
  { op: 'put("apple", 3)', key: 'apple', rows: 2, current: 2, table: true, nodes: {} },
  { op: 'put("apple", 3)', key: 'apple', rows: 3, current: 3, table: true, bucket: 1, nodes: {} },
  { op: 'put("apple", 3)', key: 'apple', rows: 3, table: true, bucket: 1, nodes: { apple: 3 }, changed: 'apple' },
  {
    op: 'merge("apple", 2, Integer::sum)', key: 'apple', rows: 3, table: true, bucket: 1,
    nodes: { apple: 5 }, changed: 'apple', result: { text: '3 + 2 → 5', tone: 'accent' },
  },
  { op: 'computeIfAbsent("pear", k -> 0)', key: 'pear', rows: 3, table: true, bucket: 2, nodes: { apple: 5, pear: 0 }, changed: 'pear' },
  {
    op: 'getOrDefault("kiwi", 0)', key: 'kiwi', rows: 3, table: true, bucket: 2,
    nodes: { apple: 5, pear: 0 }, probe: true, result: { text: '→ 0   size() == 2', tone: 'neutral' },
  },
]

// SVG units (viewBox 420 × 250).
const ROW_Y = [54, 76, 98]
const ROW_LABELS = ['h = hashCode()', 'hash = h ^ (h >>> 16)', 'index = 15 & hash']
const BUCKETS = 16
const CELL_X0 = 18
const CELL_STRIDE = 24
const CELL_W = 22
const CELL_Y = 132
const CELL_H = 24
const NODE_Y = 182
const NODE_H = 26
const NODE_W = 96
const NODE_X: Record<StoredKey, number> = { apple: 14, pear: 122 }
const cellCenter = (index: number) => CELL_X0 + index * CELL_STRIDE + CELL_W / 2

function rowValue(key: Key, row: number) {
  const { h, hash, index } = HASHES[key]
  if (row === 0) return String(h)
  if (row === 1) return String(hash)
  return `${index}   (…${index.toString(2).padStart(4, '0')})`
}

export function HashMapScene({ step }: SceneProps) {
  const { t } = useTranslation()
  const frame = FRAMES[step] ?? FRAMES[0]

  return (
    <svg className="kit-scene" viewBox="0 0 420 250" role="img" aria-label={t('scenes.hashMap.label')}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.g key={frame.op} {...swap}>
          <Chip x={16} y={20} text={frame.op} tone="accent" anchor="start" />
        </motion.g>
      </AnimatePresence>

      {ROW_LABELS.map((label, row) => (
        <AnimatePresence key={label} initial={false}>
          {frame.key && frame.rows > row && (
            <motion.g key="row" className={`hm-row${frame.current === row + 1 ? ' is-current' : ''}`} {...fade}>
              <rect x={10} y={ROW_Y[row] - 10} width={400} height={20} rx={6} />
              <text className="kit-mono is-faint" x={18} y={ROW_Y[row]}>{label}</text>
              <AnimatePresence mode="wait" initial={false}>
                <motion.text key={frame.key} className="kit-mono kit-end hm-value" x={402} y={ROW_Y[row]} {...swap}>
                  {rowValue(frame.key, row)}
                </motion.text>
              </AnimatePresence>
            </motion.g>
          )}
        </AnimatePresence>
      ))}

      <text className="kit-label" x={CELL_X0} y={CELL_Y - 12}>{t('scenes.hashMap.table')}</text>
      <AnimatePresence mode="wait" initial={false}>
        {frame.table ? (
          <motion.g key="table" {...fade}>
            {Array.from({ length: BUCKETS }, (_, index) => (
              <g key={index} className={`hm-cell${frame.bucket === index ? ' is-target' : ''}`}>
                <rect className="kit-box" x={CELL_X0 + index * CELL_STRIDE} y={CELL_Y} width={CELL_W} height={CELL_H} rx={5} />
                <text className="hm-index" x={cellCenter(index)} y={CELL_Y + CELL_H / 2}>{index}</text>
              </g>
            ))}
          </motion.g>
        ) : (
          <motion.text key="null" className="kit-mono is-faint" x={CELL_X0} y={CELL_Y + CELL_H / 2} {...fade}>
            table = null
          </motion.text>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {(Object.keys(NODE_X) as StoredKey[]).filter((key) => frame.nodes[key] !== undefined).map((key) => {
          const x = NODE_X[key]
          const changed = frame.changed === key
          return (
            <motion.g key={key} {...fade}>
              <Arrow from={[cellCenter(HASHES[key].index), CELL_Y + CELL_H + 2]} to={[x + NODE_W / 2, NODE_Y - 2]} tone="muted" />
              <rect className={`kit-box${changed ? ' tone-accent' : ''}${frame.probe && key === 'pear' ? ' tone-bad' : ''}`} x={x} y={NODE_Y} width={NODE_W} height={NODE_H} rx={7} />
              <AnimatePresence mode="wait" initial={false}>
                <motion.text key={frame.nodes[key]} className="kit-mono kit-middle" x={x + NODE_W / 2} y={NODE_Y + NODE_H / 2} {...swap}>
                  {`"${key}" = ${frame.nodes[key]}`}
                </motion.text>
              </AnimatePresence>
            </motion.g>
          )
        })}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {frame.probe && (
          <motion.g key="probe" {...fade}>
            <Chip x={232} y={NODE_Y + NODE_H / 2} text={'"kiwi" ≠ "pear"'} tone="bad" anchor="start" />
          </motion.g>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        {frame.result && (
          <motion.g key={frame.result.text} {...swap}>
            <Chip x={210} y={234} text={frame.result.text} tone={frame.result.tone} />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}
