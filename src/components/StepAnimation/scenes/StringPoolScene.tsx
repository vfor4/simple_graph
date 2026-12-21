import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import './StringPoolScene.css'

type Target = 'pool' | 'heap'
interface Variable { name: string; y: number; target: Target; arrowY: number; declaredAt: number }

// SVG units (viewBox 420 × 244). Steps follow the captions in src/content/animations/stringPool.ts.
const VARIABLES: Variable[] = [
  { name: 'a', y: 52, target: 'pool', arrowY: 68, declaredAt: 0 },
  { name: 'b', y: 94, target: 'pool', arrowY: 76, declaredAt: 1 },
  { name: 'c', y: 136, target: 'heap', arrowY: 170, declaredAt: 2 },
  { name: 'd', y: 178, target: 'pool', arrowY: 84, declaredAt: 3 },
]
const VAR_X = 24
const VAR_W = 58
const VAR_H = 30
const OBJ_X = 250
const OBJ_W = 116
const OBJ_H = 40
const POOL_OBJ_Y = 56
const HEAP_OBJ_Y = 150
const HEAP_OBJ_FROM = 2

const ACTIVE: string[][] = [['a'], ['a', 'b'], ['a', 'c'], ['a', 'd'], ['a', 'c']]
const COMPARISON: ({ expr: string; result: boolean } | null)[] = [
  null,
  { expr: 'a == b', result: true },
  { expr: 'a == c', result: false },
  { expr: 'a == d', result: true },
  { expr: 'a.equals(c)', result: true },
]
// The last step compares content, not references: highlight the objects instead of the arrows.
const COMPARES_CONTENT = 4

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } }

function arrowPath(startY: number, endY: number) {
  const startX = VAR_X + VAR_W
  const endX = OBJ_X - 2
  return `M ${startX} ${startY} C ${startX + 80} ${startY}, ${endX - 70} ${endY}, ${endX} ${endY}`
}

export function StringPoolScene({ step }: SceneProps) {
  const { t } = useTranslation()
  const active = ACTIVE[step] ?? []
  const comparison = COMPARISON[step]
  const contentCompare = step === COMPARES_CONTENT
  const objectClass = (target: Target) =>
    `pool-object${target === 'pool' ? ' is-pooled' : ''}${contentCompare ? ' is-compared' : ''}`

  return (
    <svg className="pool-scene" viewBox="0 0 420 244" role="img" aria-label={t('scenes.stringPool.label')}>
      <text className="pool-zone-label" x={VAR_X} y={30}>{t('scenes.stringPool.stack')}</text>

      <rect className="pool-heap" x={132} y={12} width={276} height={194} rx={14} />
      <text className="pool-zone-label" x={146} y={30}>{t('scenes.stringPool.heap')}</text>

      <rect className="pool-pool" x={150} y={38} width={240} height={76} rx={11} />
      <text className="pool-zone-label is-pool" x={162} y={56}>{t('scenes.stringPool.pool')}</text>

      <g className={objectClass('pool')}>
        <rect x={OBJ_X} y={POOL_OBJ_Y} width={OBJ_W} height={OBJ_H} rx={9} />
        <text x={OBJ_X + OBJ_W / 2} y={POOL_OBJ_Y + OBJ_H / 2}>"java"</text>
      </g>

      <AnimatePresence initial={false}>
        {step >= HEAP_OBJ_FROM && (
          <motion.g key="heap-object" className={objectClass('heap')} {...fade}>
            <rect x={OBJ_X} y={HEAP_OBJ_Y} width={OBJ_W} height={OBJ_H} rx={9} />
            <text x={OBJ_X + OBJ_W / 2} y={HEAP_OBJ_Y + OBJ_H / 2}>"java"</text>
          </motion.g>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {VARIABLES.filter((variable) => step >= variable.declaredAt).map((variable) => {
          const isActive = active.includes(variable.name)
          const centerY = variable.y + VAR_H / 2
          const tipX = OBJ_X - 1
          return (
            <motion.g key={variable.name} className={`pool-ref${isActive && !contentCompare ? ' is-active' : ''}`} {...fade}>
              <motion.path
                className="pool-arrow"
                d={arrowPath(centerY, variable.arrowY)}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
              <path className="pool-arrow-head" d={`M ${tipX - 7} ${variable.arrowY - 4} L ${tipX} ${variable.arrowY} L ${tipX - 7} ${variable.arrowY + 4}`} />
              <g className={`pool-variable${isActive ? ' is-active' : ''}`}>
                <rect x={VAR_X} y={variable.y} width={VAR_W} height={VAR_H} rx={8} />
                <text x={VAR_X + VAR_W / 2} y={centerY}>{variable.name}</text>
              </g>
            </motion.g>
          )
        })}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        {comparison && (
          <motion.g
            key={step}
            className={`pool-result${comparison.result ? ' is-true' : ' is-false'}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <rect x={130} y={214} width={160} height={24} rx={12} />
            <text x={210} y={226}>{`${comparison.expr} → ${comparison.result}`}</text>
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}
