import { useEffect, useRef, useState } from 'react'
import { motion, useAnimate, useReducedMotion } from 'motion/react'
import './WatchingEye.css'

/** How far (px) the iris may travel from the eye's center. */
const MAX_OFFSET = 4.5
/** Pointer distance (px) at which the eye looks fully sideways. */
const FULL_TURN_DISTANCE = 220
/** How much the iris flattens when it looks fully sideways (foreshortening). */
const MAX_SQUASH = 0.3

type Gaze = { x: number; y: number; angle: number; squash: number }

const CENTER: Gaze = { x: 0, y: 0, angle: 0, squash: 1 }

const SPRING = { type: 'spring', stiffness: 260, damping: 22, mass: 0.6 } as const

/** A small glossy eyeball that follows the pointer and blinks now and then. Decorative only. */
export function WatchingEye() {
  const eyeRef = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const [gaze, setGaze] = useState<Gaze>(CENTER)
  const [ballRef, animateBall] = useAnimate<HTMLSpanElement>()

  useEffect(() => {
    if (reduceMotion) return
    let frame = 0
    let pointer: { x: number; y: number } | null = null

    const update = () => {
      frame = 0
      const eye = eyeRef.current
      if (!eye) return
      if (!pointer) {
        setGaze(CENTER)
        return
      }
      const box = eye.getBoundingClientRect()
      const dx = pointer.x - (box.left + box.width / 2)
      const dy = pointer.y - (box.top + box.height / 2)
      const distance = Math.hypot(dx, dy)
      if (distance < 0.5) {
        setGaze(CENTER)
        return
      }
      const reach = Math.min(1, distance / FULL_TURN_DISTANCE)
      const ux = dx / distance
      const uy = dy / distance
      setGaze({
        x: ux * MAX_OFFSET * reach,
        y: uy * MAX_OFFSET * reach,
        angle: (Math.atan2(dy, dx) * 180) / Math.PI,
        squash: 1 - MAX_SQUASH * reach,
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      schedule()
    }
    const onLeave = () => {
      pointer = null
      schedule()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) return
    let timer = 0
    const queue = () => {
      timer = window.setTimeout(() => {
        if (ballRef.current) {
          animateBall(ballRef.current, { scaleY: [1, 0.08, 1] }, { duration: 0.18, times: [0, 0.45, 1], ease: 'easeInOut' })
        }
        queue()
      }, 2600 + Math.random() * 4200)
    }
    queue()
    return () => window.clearTimeout(timer)
  }, [reduceMotion, ballRef, animateBall])

  return (
    <span className="watching-eye" ref={eyeRef} aria-hidden="true">
      <span className="watching-eye-ball" ref={ballRef}>
        {/* Outer layer moves and points toward the cursor; inner layer flattens along that direction. */}
        <motion.span
          className="watching-eye-track"
          initial={false}
          animate={{ x: gaze.x, y: gaze.y, rotate: gaze.angle }}
          transition={SPRING}
        >
          <motion.span
            className="watching-eye-iris"
            initial={false}
            animate={{ scaleX: gaze.squash }}
            transition={SPRING}
          >
            <span className="watching-eye-pupil" />
          </motion.span>
        </motion.span>
        <span className="watching-eye-glint" />
      </span>
    </span>
  )
}
