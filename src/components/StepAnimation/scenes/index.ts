import type { ComponentType } from 'react'
import { SynchronizedScene } from './SynchronizedScene'

export interface SceneProps { step: number }

/** Scene id (from TopicAnimation.scene in src/content/animations) → component that draws one step. */
export const SCENES: Record<string, ComponentType<SceneProps>> = {
  synchronized: SynchronizedScene,
}
