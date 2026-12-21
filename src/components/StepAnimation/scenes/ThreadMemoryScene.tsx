import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import './ThreadMemoryScene.css'

type ThreadId = 1 | 2

// SVG units (viewBox 420 × 256). Steps follow the captions in src/content/animations/threadMemory.ts.
const COLUMN_X: Record<ThreadId, number> = { 1: 16, 2: 224 }
const COLUMN_W = 180
const PILL_Y = 10
const STACK_Y = 44
const STACK_H = 92
const SLOT_X = 10
const SLOT_W = 160
const SLOT_H = 24
const LOCAL_Y = 68
const REF_Y = 100
const HEAP = { x: 16, y: 164, w: 388, h: 84 }
const OBJECT = { x: 150, y: 190, w: 120, h: 44 }

/** First step at which each thing exists. */
const THREAD_FROM: Record<ThreadId, number> = { 1: 1, 2: 4 }
const LOCAL_FROM: Record<ThreadId, number> = { 1: 2, 2: 5 }
const REF_FROM: Record<ThreadId, number> = { 1: 3, 2: 5 }
const INCREMENTED_AT = 6
const RUNNING: ThreadId[][] = [[], [1], [1], [1], [2], [2], [1, 2]]
/** Steps where both references point at the object. */
const SHARED_FROM = 5

const appear = { initial: { opacity: 0, y: -6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.3 } }
const swap = { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: { duration: 0.2 } }

function arrowPath(thread: ThreadId) {
  const startX = COLUMN_X[thread] + SLOT_X + SLOT_W - 14
  const startY = REF_Y + SLOT_H / 2
  const endX = OBJECT.x + OBJECT.w / 2 + (thread === 1 ? -16 : 16)
  const endY = OBJECT.y - 2
  return { d: `M ${startX} ${startY} C ${startX} ${startY + 44}, ${endX} ${endY - 40}, ${endX} ${endY}`, startX, startY, endX, endY }
}

export function ThreadMemoryScene({ step }: SceneProps) {
  const { t } = useTranslation()
  const running = RUNNING[step] ?? []
  const incremented = step >= INCREMENTED_AT
  const count = incremented ? 2 : 0

  return (
    <svg className="tm-scene" viewBox="0 0 420 256" role="img" aria-label={t('scenes.threadMemory.label')}>
      {/* Heap: always there, shared by every thread. */}
      <rect className="tm-heap" x={HEAP.x} y={HEAP.y} width={HEAP.w} height={HEAP.h} rx={14} />
      <text className="tm-zone-label" x={HEAP.x + 12} y={HEAP.y + 15}>{t('scenes.threadMemory.heap')}</text>
      <text className="tm-tag is-shared" x={HEAP.x + HEAP.w - 12} y={HEAP.y + 15}>{t('scenes.threadMemory.shared')}</text>

      <g className={`tm-object${step >= SHARED_FROM ? ' is-shared' : ''}${incremented ? ' is-changed' : ''}`}>
        <rect x={OBJECT.x} y={OBJECT.y} width={OBJECT.w} height={OBJECT.h} rx={9} />
        <text className="tm-object-type" x={OBJECT.x + OBJECT.w / 2} y={OBJECT.y + 14}>Counter</text>
        <AnimatePresence mode="wait" initial={false}>
          <motion.text key={count} className="tm-object-value" x={OBJECT.x + OBJECT.w / 2} y={OBJECT.y + 31} {...swap}>
            {`count = ${count}`}
          </motion.text>
        </AnimatePresence>
      </g>

      {([1, 2] as const).map((thread) => {
        const x = COLUMN_X[thread]
        const isRunning = running.includes(thread)
        const arrow = arrowPath(thread)
        return (
          <AnimatePresence key={thread} initial={false}>
            {step >= THREAD_FROM[thread] && (
              <motion.g key="thread" className={`tm-thread thread-${thread}${isRunning ? ' is-running' : ''}`} {...appear}>
                <rect className="tm-pill" x={x} y={PILL_Y} width={COLUMN_W} height={26} rx={13} />
                <circle className="tm-dot" cx={x + 16} cy={PILL_Y + 13} r={3.5} />
                <text className="tm-pill-name" x={x + 26} y={PILL_Y + 13}>{t('scenes.threadMemory.thread', { n: thread })}</text>

                <rect className="tm-stack" x={x} y={STACK_Y} width={COLUMN_W} height={STACK_H} rx={12} />
                <text className="tm-zone-label" x={x + 12} y={STACK_Y + 14}>{t('scenes.threadMemory.stack')}</text>
                <text className="tm-tag" x={x + COLUMN_W - 12} y={STACK_Y + 14}>{t('scenes.threadMemory.private')}</text>

                <AnimatePresence initial={false}>
                  {step >= LOCAL_FROM[thread] && (
                    <motion.g key="local" className={`tm-slot${incremented ? ' is-changed' : ''}`} {...swap}>
                      <rect x={x + SLOT_X} y={LOCAL_Y} width={SLOT_W} height={SLOT_H} rx={6} />
                      <text className="tm-slot-name" x={x + SLOT_X + 10} y={LOCAL_Y + SLOT_H / 2}>int local</text>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.text key={incremented ? 1 : 0} className="tm-slot-value" x={x + SLOT_X + SLOT_W - 10} y={LOCAL_Y + SLOT_H / 2} {...swap}>
                          {incremented ? 1 : 0}
                        </motion.text>
                      </AnimatePresence>
                    </motion.g>
                  )}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {step >= REF_FROM[thread] && (
                    <motion.g key="ref" className="tm-ref" {...swap}>
                      <rect className="tm-slot-box" x={x + SLOT_X} y={REF_Y} width={SLOT_W} height={SLOT_H} rx={6} />
                      <text className="tm-slot-name" x={x + SLOT_X + 10} y={REF_Y + SLOT_H / 2}>Counter c</text>
                      <motion.path
                        className="tm-arrow"
                        d={arrow.d}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
                      />
                      <path className="tm-arrow" d={`M ${arrow.endX - 4} ${arrow.endY - 7} L ${arrow.endX} ${arrow.endY} L ${arrow.endX + 4} ${arrow.endY - 7}`} />
                      <circle className="tm-ref-dot" cx={arrow.startX} cy={arrow.startY} r={3} />
                    </motion.g>
                  )}
                </AnimatePresence>
              </motion.g>
            )}
          </AnimatePresence>
        )
      })}
    </svg>
  )
}
