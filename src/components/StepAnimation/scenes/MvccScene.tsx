import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import { Arrow, Chip, fade, swap, type Tone } from './sceneKit'
import './MvccScene.css'

type Status = 'live' | 'new' | 'old' | 'dead'
type Actor = 'writer' | 'oldSnapshot' | 'newSnapshot'

interface Version { xmin: number; xmax: number; stock: number; status: Status; changed?: boolean }
interface Frame {
  v1?: Version
  v2?: Version
  actors: Actor[]
  result?: { text: string; tone: Tone }
}

// Steps follow the captions in src/content/animations/mvcc.ts.
const FRAMES: Frame[] = [
  { v1: { xmin: 1000, xmax: 0, stock: 10, status: 'live' }, actors: [] },
  {
    v1: { xmin: 1000, xmax: 1005, stock: 10, status: 'old', changed: true },
    v2: { xmin: 1005, xmax: 0, stock: 9, status: 'new', changed: true },
    actors: ['writer'],
  },
  {
    v1: { xmin: 1000, xmax: 1005, stock: 10, status: 'old' },
    v2: { xmin: 1005, xmax: 0, stock: 9, status: 'new' },
    actors: ['writer', 'oldSnapshot'],
  },
  {
    v1: { xmin: 1000, xmax: 1005, stock: 10, status: 'dead' },
    v2: { xmin: 1005, xmax: 0, stock: 9, status: 'live' },
    actors: ['newSnapshot'],
  },
  {
    v2: { xmin: 1005, xmax: 0, stock: 9, status: 'live' },
    actors: ['newSnapshot'],
    result: { text: 'VACUUM products;', tone: 'ok' },
  },
]

// SVG units (viewBox 420 × 196).
const TABLE_X = 172
const TABLE_W = 232
const HEADER_Y = 28
const ROW_H = 28
const ROW_Y = { v1: 44, v2: 82 }
const COLUMNS = [
  { key: 'xmin', x: 206 },
  { key: 'xmax', x: 262 },
  { key: 'stock', x: 314 },
] as const
const STATUS_X = 368
const PILL_X = 12
const PILL_W = 122
const ACTOR_Y: Record<Actor, number> = { oldSnapshot: 58, writer: 96, newSnapshot: 138 }
const ACTOR_TARGET: Record<Actor, keyof typeof ROW_Y> = { oldSnapshot: 'v1', writer: 'v2', newSnapshot: 'v2' }
const ACTOR_TONE: Record<Actor, Tone> = { writer: 'accent', oldSnapshot: 'neutral', newSnapshot: 'ok' }

export function MvccScene({ step }: SceneProps) {
  const { t } = useTranslation()
  const frame = FRAMES[step] ?? FRAMES[0]
  const actorLabel = (actor: Actor) =>
    actor === 'writer' ? t('scenes.mvcc.txn', { id: 1005 }) : t(actor === 'oldSnapshot' ? 'scenes.mvcc.oldSnapshot' : 'scenes.mvcc.newSnapshot')

  return (
    <svg className="kit-scene" viewBox="0 0 420 196" role="img" aria-label={t('scenes.mvcc.label')}>
      <text className="kit-mono is-faint mv-header" x={TABLE_X} y={10}>products · id = 1</text>
      {COLUMNS.map((column) => (
        <text key={column.key} className="kit-mono is-faint kit-middle mv-header" x={column.x} y={HEADER_Y}>{column.key}</text>
      ))}

      {/* Where v1 was, once VACUUM has removed it. */}
      <AnimatePresence initial={false}>
        {!frame.v1 && (
          <motion.g key="free" {...fade}>
            <rect className="mv-free" x={TABLE_X} y={ROW_Y.v1} width={TABLE_W} height={ROW_H} rx={7} />
            <text className="kit-label kit-middle" x={TABLE_X + TABLE_W / 2} y={ROW_Y.v1 + ROW_H / 2}>{t('scenes.mvcc.free')}</text>
          </motion.g>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {(['v1', 'v2'] as const).map((id) => {
          const version = frame[id]
          if (!version) return null
          const y = ROW_Y[id]
          return (
            <motion.g key={id} className={`mv-row is-${version.status}`} {...fade}>
              <rect className="mv-row-box" x={TABLE_X} y={y} width={TABLE_W} height={ROW_H} rx={7} />
              {COLUMNS.map((column) => (
                <AnimatePresence key={column.key} mode="wait" initial={false}>
                  <motion.text
                    key={version[column.key]}
                    className={`kit-mono kit-middle mv-cell${version.changed && column.key === 'xmax' && id === 'v1' ? ' is-changed' : ''}`}
                    x={column.x}
                    y={y + ROW_H / 2}
                    {...swap}
                  >
                    {version[column.key]}
                  </motion.text>
                </AnimatePresence>
              ))}
              <AnimatePresence mode="wait" initial={false}>
                <motion.text key={version.status} className="kit-label kit-middle mv-status" x={STATUS_X} y={y + ROW_H / 2} {...swap}>
                  {t(`scenes.mvcc.${version.status}`)}
                </motion.text>
              </AnimatePresence>
            </motion.g>
          )
        })}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {frame.actors.map((actor) => {
          const y = ACTOR_Y[actor]
          const target = ACTOR_TARGET[actor]
          const tone = ACTOR_TONE[actor]
          return (
            <motion.g key={actor} {...fade}>
              <rect className={`kit-box tone-${tone}`} x={PILL_X} y={y - 13} width={PILL_W} height={26} rx={13} />
              <text className={`kit-name kit-middle kit-text tone-${tone}`} x={PILL_X + PILL_W / 2} y={y}>{actorLabel(actor)}</text>
              <Arrow from={[PILL_X + PILL_W + 2, y]} to={[TABLE_X - 3, ROW_Y[target] + ROW_H / 2]} axis="h" tone={tone === 'neutral' ? 'accent' : tone} />
            </motion.g>
          )
        })}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        {frame.result && (
          <motion.g key={frame.result.text} {...swap}>
            <Chip x={TABLE_X + TABLE_W / 2} y={178} text={frame.result.text} tone={frame.result.tone} />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}
