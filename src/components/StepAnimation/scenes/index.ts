import type { ComponentType } from 'react'
import { StringPoolScene } from './StringPoolScene'
import { SynchronizedScene } from './SynchronizedScene'
import { ThreadMemoryScene } from './ThreadMemoryScene'

export interface SceneProps { step: number }

/** Scene id (from TopicAnimation.scene in src/content/animations) → component that draws one step. */
export const SCENES: Record<string, ComponentType<SceneProps>> = {
  synchronized: SynchronizedScene,
  stringPool: StringPoolScene,
  threadMemory: ThreadMemoryScene,
}
