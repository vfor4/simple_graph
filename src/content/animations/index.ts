import type { TopicAnimation } from '../types'
import { stringPoolAnimation } from './stringPool'
import { synchronizedAnimation } from './synchronized'
import { threadMemoryAnimation } from './threadMemory'

/** Topic id → animation. Animations stay in code for now; everything else comes from content/. */
export const ANIMATIONS: Record<string, TopicAnimation> = {
  synchronized: synchronizedAnimation,
  string: stringPoolAnimation,
  'java-memory-model': threadMemoryAnimation,
}
