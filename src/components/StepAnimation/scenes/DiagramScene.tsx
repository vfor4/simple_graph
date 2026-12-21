import { AnimatePresence, motion } from 'motion/react'
import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import { Arrow, Chip, fade, swap, type Point, type Tone } from './sceneKit'
import './DiagramScene.css'

/**
 * A data-driven scene: boxes, arrows, chips and tokens that move between steps.
 * Each scene is a `DiagramSpec`; `diagram(spec)` turns it into a scene component.
 */

type Side = 't' | 'r' | 'b' | 'l'
/** A box edge midpoint (`id.side`), a box center (`id`), or a point. */
export type Anchor = string | Point

export interface DBox {
  id: string
  x: number
  y: number
  w: number
  h: number
  /** zone = dashed container with its title top-left. */
  kind?: 'box' | 'zone' | 'pill' | 'cell'
  /** i18n key: small uppercase label. */
  title?: string
  /** i18n key: centered sans text, above `text` when both are set. */
  label?: string
  /** Code: centered mono lines. */
  text?: string | string[]
  /** Text alignment for `text`; `start` lines up on the left (logs). */
  align?: 'middle' | 'start'
}

export interface DArrow {
  from: Anchor
  to: Anchor
  tone?: Tone
  dashed?: boolean
  /** i18n key, drawn at the midpoint. */
  label?: string
}

export interface DToken {
  /** Same id across frames = the same token, animated to its new place. */
  id: string
  at: Anchor
  text: string
  tone?: Tone
}

export interface DChip {
  x: number
  y: number
  /** Code, shown as is. */
  text: string
  tone?: Tone
  anchor?: 'start' | 'middle' | 'end'
}

export interface DFrame {
  /** Box ids not shown in this step. */
  hide?: string[]
  tone?: Record<string, Tone>
  /** Per-step override of a box's code text. */
  text?: Record<string, string | string[]>
  /** Per-step override of a box's label (i18n key; empty string = none), e.g. a status word. */
  label?: Record<string, string>
  arrows?: DArrow[]
  tokens?: DToken[]
  chips?: DChip[]
}

export interface DiagramSpec {
  /** The viewBox is 420 × height. */
  height: number
  /** i18n key for the aria-label. */
  label: string
  boxes: DBox[]
  /** Drawn in every step, under the frame's own arrows. */
  arrows?: DArrow[]
  /** One per step. */
  frames: DFrame[]
}

const LINE_HEIGHT = 14
const TITLE_SPACE = 16

function anchorPoint(boxes: Map<string, DBox>, anchor: Anchor): { point: Point; side?: Side } {
  if (typeof anchor !== 'string') return { point: anchor }
  const dot = anchor.lastIndexOf('.')
  const side = dot > 0 ? anchor.slice(dot + 1) as Side : undefined
  const box = boxes.get(side ? anchor.slice(0, dot) : anchor)
  if (!box) throw new Error(`DiagramScene: unknown box in anchor "${anchor}"`)
  const { x, y, w, h } = box
  switch (side) {
    case 't': return { point: [x + w / 2, y], side }
    case 'r': return { point: [x + w, y + h / 2], side }
    case 'b': return { point: [x + w / 2, y + h], side }
    case 'l': return { point: [x, y + h / 2], side }
    default: return { point: [x + w / 2, y + h / 2] }
  }
}

const arrowKey = (arrow: DArrow) => JSON.stringify([arrow.from, arrow.to, arrow.tone, arrow.dashed, arrow.label])

function DiagramArrow({ arrow, boxes }: { arrow: DArrow; boxes: Map<string, DBox> }) {
  const { t } = useTranslation()
  const from = anchorPoint(boxes, arrow.from)
  const to = anchorPoint(boxes, arrow.to)
  const side = from.side ?? to.side
  const axis = side === 'l' || side === 'r' ? 'h' : 'v'
  const tone = arrow.tone ?? 'accent'
  return (
    <>
      <Arrow from={from.point} to={to.point} axis={axis} tone={tone} dashed={arrow.dashed} />
      {arrow.label && (
        <text
          className={`kit-label kit-middle kit-text tone-${tone}`}
          x={(from.point[0] + to.point[0]) / 2}
          y={(from.point[1] + to.point[1]) / 2 - 9}
        >
          {t(arrow.label)}
        </text>
      )}
    </>
  )
}

function BoxContent({ box, tone, text, label }: { box: DBox; tone: Tone; text?: string | string[]; label?: string }) {
  const { t } = useTranslation()
  const { x, y, w, h } = box
  const zone = box.kind === 'zone'
  const top = y + (box.title ? TITLE_SPACE : 0)
  const middle = (top + y + h) / 2
  const lines = text === undefined ? [] : Array.isArray(text) ? text : [text]
  const start = box.align === 'start'
  // The label (sans) and the code lines (mono) stack around the middle, label first.
  const count = lines.length + (label ? 1 : 0)
  const lineY = (index: number) => middle + (index - (count - 1) / 2) * LINE_HEIGHT
  const offset = label ? 1 : 0

  return (
    <>
      {box.title && (
        <text className={`kit-label${zone ? '' : ' kit-middle'}`} x={zone ? x + 10 : x + w / 2} y={y + 12}>
          {t(box.title)}
        </text>
      )}
      <AnimatePresence mode="wait" initial={false}>
        {count > 0 && (
          <motion.g key={`${label ?? ''}\n${lines.join('\n')}`} {...swap}>
            {label && <text className={`kit-name kit-middle kit-text tone-${tone}`} x={x + w / 2} y={lineY(0)}>{t(label)}</text>}
            {lines.map((line, index) => (
              <text
                key={index}
                className={`kit-mono kit-text tone-${tone}${start ? '' : ' kit-middle'}`}
                x={start ? x + 10 : x + w / 2}
                y={lineY(index + offset)}
              >
                {line}
              </text>
            ))}
          </motion.g>
        )}
      </AnimatePresence>
    </>
  )
}

const RADIUS = { box: 10, zone: 12, cell: 5 } as const

export function DiagramScene({ step, spec }: SceneProps & { spec: DiagramSpec }) {
  const { t } = useTranslation()
  const frame = spec.frames[step] ?? spec.frames[0]
  const boxes = new Map(spec.boxes.map((box) => [box.id, box]))
  const hidden = new Set(frame.hide)

  return (
    <svg className="kit-scene" viewBox={`0 0 420 ${spec.height}`} role="img" aria-label={t(spec.label)}>
      {spec.boxes.map((box) => {
        const kind = box.kind ?? 'box'
        const tone = frame.tone?.[box.id] ?? 'neutral'
        return (
          <AnimatePresence key={box.id} initial={false}>
            {!hidden.has(box.id) && (
              <motion.g key="box" {...fade}>
                <rect
                  className={kind === 'zone' ? `dg-zone tone-${tone}` : `kit-box tone-${tone}`}
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx={kind === 'pill' ? box.h / 2 : RADIUS[kind]}
                />
                <BoxContent box={box} tone={tone} text={frame.text?.[box.id] ?? box.text} label={frame.label?.[box.id] ?? box.label} />
              </motion.g>
            )}
          </AnimatePresence>
        )
      })}

      {spec.arrows?.map((arrow) => <DiagramArrow key={arrowKey(arrow)} arrow={arrow} boxes={boxes} />)}
      <AnimatePresence initial={false}>
        {frame.arrows?.map((arrow) => (
          <motion.g key={arrowKey(arrow)} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <DiagramArrow arrow={arrow} boxes={boxes} />
          </motion.g>
        ))}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {frame.chips?.map((chip) => (
          <motion.g key={`${chip.text}@${chip.x},${chip.y}`} {...swap}>
            <Chip x={chip.x} y={chip.y} text={chip.text} tone={chip.tone} anchor={chip.anchor} />
          </motion.g>
        ))}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {frame.tokens?.map((token) => {
          const [x, y] = anchorPoint(boxes, token.at).point
          return (
            <motion.g
              key={token.id}
              initial={{ x, y, opacity: 0 }}
              animate={{ x, y, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.g key={token.text} {...swap}>
                  <Chip x={0} y={0} text={token.text} tone={token.tone ?? 'accent'} />
                </motion.g>
              </AnimatePresence>
            </motion.g>
          )
        })}
      </AnimatePresence>
    </svg>
  )
}

/** Turns a spec into a scene component for the registry. */
export function diagram(spec: DiagramSpec): ComponentType<SceneProps> {
  return function Diagram({ step }: SceneProps) {
    return <DiagramScene step={step} spec={spec} />
  }
}
