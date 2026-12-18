import type { ComponentType } from 'react'
import { SynchronizedScene } from './SynchronizedScene'

export interface SceneProps { step: number }

/** Scene id (from TopicDefinition.animation.scene) → component that draws one step. */
export const SCENES: Record<string, ComponentType<SceneProps>> = {
  synchronized: SynchronizedScene,
}
