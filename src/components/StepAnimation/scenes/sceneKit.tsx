import { motion } from 'motion/react'
import './sceneKit.css'

/** Building blocks shared by the SVG scenes: arrows, chips, tones and motion presets. */

export type Tone = 'neutral' | 'accent' | 'ok' | 'bad' | 'muted'
export type Point = readonly [number, number]

export const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } }
export const swap = { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: { duration: 0.2 } }

const round = (value: number) => Math.round(value * 10) / 10

interface ArrowProps {
  from: Point
  to: Point
  /** Which way the curve leaves and enters: vertically (default) or horizontally. Ignored with `controls`. */
  axis?: 'v' | 'h'
  controls?: readonly [Point, Point]
  tone?: Tone
  dashed?: boolean
  delay?: number
}

/** A single cubic arrow that draws itself in when mounted; key it to redraw. */
export function Arrow({ from, to, axis = 'v', controls, tone = 'accent', dashed = false, delay = 0 }: ArrowProps) {
  const [x1, y1] = from
  const [x2, y2] = to
  const midX = (x1 + x2) / 2
  const midY = (y1 + y2) / 2
  const [c1, c2] = controls ?? (axis === 'v' ? [[x1, midY], [x2, midY]] as const : [[midX, y1], [midX, y2]] as const)
  const d = `M ${x1} ${y1} C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${x2} ${y2}`

  // The head follows the curve's direction at its end.
  const fromLast = c2[0] === x2 && c2[1] === y2 ? from : c2
  const angle = Math.atan2(y2 - fromLast[1], x2 - fromLast[0])
  const backX = x2 - 7 * Math.cos(angle)
  const backY = y2 - 7 * Math.sin(angle)
  const sideX = 4 * Math.sin(angle)
  const sideY = -4 * Math.cos(angle)
  const head = `M ${round(backX + sideX)} ${round(backY + sideY)} L ${x2} ${y2} L ${round(backX - sideX)} ${round(backY - sideY)}`

  return (
    <g className={`kit-arrow tone-${tone}${dashed ? ' is-dashed' : ''}`}>
      {dashed
        ? <motion.path d={d} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay }} />
        : <motion.path d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, ease: 'easeOut', delay }} />}
      <motion.path d={head} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15, delay: delay + (dashed ? 0.15 : 0.35) }} />
    </g>
  )
}

interface ChipProps {
  x: number
  /** Vertical center. */
  y: number
  text: string
  tone?: Tone
  anchor?: 'start' | 'middle' | 'end'
}

/** A rounded label in monospace; its width is estimated from the text length. */
export function Chip({ x, y, text, tone = 'neutral', anchor = 'middle' }: ChipProps) {
  const width = [...text].length * 6.7 + 22
  const left = anchor === 'middle' ? x - width / 2 : anchor === 'start' ? x : x - width
  return (
    <g className={`kit-chip tone-${tone}`}>
      <rect x={left} y={y - 12} width={width} height={24} rx={12} />
      <text x={left + width / 2} y={y}>{text}</text>
    </g>
  )
}
