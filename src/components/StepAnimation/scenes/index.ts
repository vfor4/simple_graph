import type { ComponentType } from 'react'
import { CasLoopScene } from './CasLoopScene'
import { diagram } from './DiagramScene'
import { ANOMALIES } from './diagrams/anomalies'
import { REQUIRES_NEW } from './diagrams/requiresNew'
import { SKIP_LOCKED } from './diagrams/skipLocked'
import { STREAMS_LAZINESS } from './diagrams/streamsLaziness'
import { THREAD_STATES } from './diagrams/threadStates'
import { TOKEN_BUCKET } from './diagrams/tokenBucket'
import { HashMapScene } from './HashMapScene'
import { MvccScene } from './MvccScene'
import { ProxyScene } from './ProxyScene'
import { RaceConditionScene } from './RaceConditionScene'
import { StringPoolScene } from './StringPoolScene'
import { SynchronizedScene } from './SynchronizedScene'
import { ThreadMemoryScene } from './ThreadMemoryScene'

export interface SceneProps { step: number }

/** Scene id (from TopicAnimation.scene in src/content/animations) → component that draws one step. */
export const SCENES: Record<string, ComponentType<SceneProps>> = {
  synchronized: SynchronizedScene,
  stringPool: StringPoolScene,
  threadMemory: ThreadMemoryScene,
  hashMap: HashMapScene,
  raceCondition: RaceConditionScene,
  casLoop: CasLoopScene,
  proxy: ProxyScene,
  mvcc: MvccScene,
  streamsLaziness: diagram(STREAMS_LAZINESS),
  threadStates: diagram(THREAD_STATES),
  requiresNew: diagram(REQUIRES_NEW),
  skipLocked: diagram(SKIP_LOCKED),
  anomalies: diagram(ANOMALIES),
  tokenBucket: diagram(TOKEN_BUCKET),
}
