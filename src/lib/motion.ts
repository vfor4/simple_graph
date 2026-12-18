import type { Transition } from 'motion/react'

/** Shared spring so the tree, panel and labels move with the same feel. */
export const spring: Transition = { type: 'spring', stiffness: 260, damping: 32, mass: 0.9 }
