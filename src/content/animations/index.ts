import type { TopicAnimation } from '../types'
import { synchronizedAnimation } from './synchronized'

/** Topic id → animation. Animations stay in code for now; everything else comes from content/. */
export const ANIMATIONS: Record<string, TopicAnimation> = {
  synchronized: synchronizedAnimation,
}
