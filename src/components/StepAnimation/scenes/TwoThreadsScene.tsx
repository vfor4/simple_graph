import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Arrow, Chip, swap, type Point, type Tone } from './sceneKit'
import './TwoThreadsScene.css'

type ThreadId = 'a' | 'b'

export interface ThreadFrame {
  /** One or two short code lines shown in the thread box. */
  lines: string[]
  tone?: Tone
}

export interface TwoThreadsFrame {
  a: ThreadFrame
  b: ThreadFrame
  /** The shared variable, as code, e.g. `hits = 5`. */
  memory: string
  memoryTone?: Tone
  arrow?: { thread: ThreadId; kind: 'read' | 'write' | 'cas'; tone?: Tone }
  result?: { text: string; tone: Tone }
}

// SVG units (viewBox 420 × 222).
const BOX_X: Record<ThreadId, number> = { a: 16, b: 254 }
const BOX_W = 150
const BOX_Y = 14
const BOX_H = 62
const MEMORY = { x: 140, y: 128, w: 140, h: 54 }

const ARROW_ENDS: Record<ThreadId, { thread: Point; memory: Point }> = {
  a: { thread: [91, BOX_Y + BOX_H + 2], memory: [190, MEMORY.y - 2] },
  b: { thread: [329, BOX_Y + BOX_H + 2], memory: [230, MEMORY.y - 2] },
}

/** Two threads above one shared variable; each step says what each thread holds and which way data moves. */
export function TwoThreadsScene({ step, frames }: { step: number; frames: TwoThreadsFrame[] }) {
  const { t } = useTranslation()
  const frame = frames[step] ?? frames[0]
  const arrow = frame.arrow

  return (
    <svg className="kit-scene" viewBox="0 0 420 222" role="img" aria-label={t('scenes.twoThreads.label')}>
      {(['a', 'b'] as const).map((thread) => {
        const x = BOX_X[thread]
        const { lines, tone = 'neutral' } = frame[thread]
        return (
          <g key={thread} className={`tt-thread thread-${thread}`}>
            <rect className={`kit-box tone-${tone}`} x={x} y={BOX_Y} width={BOX_W} height={BOX_H} rx={12} />
            <circle className="tt-dot" cx={x + BOX_W / 2 - 34} cy={BOX_Y + 16} r={3.5} />
            <text className="kit-name" x={x + BOX_W / 2 - 26} y={BOX_Y + 16}>
              {t(thread === 'a' ? 'scenes.twoThreads.threadA' : 'scenes.twoThreads.threadB')}
            </text>
            <AnimatePresence mode="wait" initial={false}>
              <motion.g key={lines.join('|')} {...swap}>
                {lines.map((line, index) => (
                  <text
                    key={index}
                    className={`kit-mono kit-middle kit-text tone-${tone}`}
                    x={x + BOX_W / 2}
                    y={lines.length === 1 ? BOX_Y + 40 : BOX_Y + 35 + index * 15}
                  >
                    {line}
                  </text>
                ))}
              </motion.g>
            </AnimatePresence>
          </g>
        )
      })}

      <rect className={`kit-box tt-memory tone-${frame.memoryTone ?? 'neutral'}`} x={MEMORY.x} y={MEMORY.y} width={MEMORY.w} height={MEMORY.h} rx={12} />
      <text className="kit-label kit-middle" x={MEMORY.x + MEMORY.w / 2} y={MEMORY.y + 14}>{t('scenes.twoThreads.shared')}</text>
      <AnimatePresence mode="wait" initial={false}>
        <motion.text
          key={frame.memory}
          className={`kit-mono kit-middle kit-text tone-${frame.memoryTone ?? 'neutral'}`}
          x={MEMORY.x + MEMORY.w / 2}
          y={MEMORY.y + 35}
          {...swap}
        >
          {frame.memory}
        </motion.text>
      </AnimatePresence>

      {arrow && (
        <g key={`arrow-${step}`}>
          <Arrow
            from={arrow.kind === 'read' ? ARROW_ENDS[arrow.thread].memory : ARROW_ENDS[arrow.thread].thread}
            to={arrow.kind === 'read' ? ARROW_ENDS[arrow.thread].thread : ARROW_ENDS[arrow.thread].memory}
            tone={arrow.tone ?? 'accent'}
          />
          <text
            className={`kit-label tt-arrow-label kit-text tone-${arrow.tone ?? 'accent'}${arrow.thread === 'a' ? ' kit-end' : ''}`}
            x={arrow.thread === 'a' ? 130 : 290}
            y={104}
          >
            {t(`scenes.twoThreads.${arrow.kind}`)}
          </text>
        </g>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {frame.result && (
          <motion.g key={frame.result.text} {...swap}>
            <Chip x={210} y={206} text={frame.result.text} tone={frame.result.tone} />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}
