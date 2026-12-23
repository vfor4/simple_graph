import type { ComponentType } from 'react'
import { CasLoopScene } from './CasLoopScene'
import { diagram } from './DiagramScene'
import { ANOMALIES } from './diagrams/anomalies'
import { DIRTY_CHECKING } from './diagrams/dirtyChecking'
import { JPA_LAYERS } from './diagrams/jpaLayers'
import { REQUIRES_NEW } from './diagrams/requiresNew'
import { SKIP_LOCKED } from './diagrams/skipLocked'
import { STREAMS_LAZINESS } from './diagrams/streamsLaziness'
import { THREAD_STATES } from './diagrams/threadStates'
import { TOKEN_BUCKET } from './diagrams/tokenBucket'
import { TX_LIFECYCLE } from './diagrams/txLifecycle'
import { TX_PROXY } from './diagrams/txProxy'
import { TX_REQUIRED } from './diagrams/txRequired'
import { LEAKY_BUCKET } from './diagrams/leakyBucket'
import { LEAST_CONNECTIONS } from './diagrams/leastConnections'
import { ROUND_ROBIN } from './diagrams/roundRobin'
import { SLIDING_WINDOW } from './diagrams/slidingWindow'
import { STUB_JOURNEY } from './diagrams/stubJourney'
import { ENCODE_HELLO } from './diagrams/encodeHello'
import { VARINT } from './diagrams/varint'
import { TCP_DELIVERY } from './diagrams/tcpDelivery'
import { HTTP2_MULTIPLEX } from './diagrams/http2Multiplex'
import { SAME_FEATURE } from './diagrams/sameFeature'
import { CODEGEN } from './diagrams/codegen'
import { BIDI_STREAM, CLIENT_STREAM, SERVER_STREAM, UNARY_CALL } from './diagrams/callKinds'
import { LOST_RESPONSE } from './diagrams/lostResponse'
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
  txLifecycle: diagram(TX_LIFECYCLE),
  txRequired: diagram(TX_REQUIRED),
  txProxy: diagram(TX_PROXY),
  jpaLayers: diagram(JPA_LAYERS),
  dirtyChecking: diagram(DIRTY_CHECKING),
  skipLocked: diagram(SKIP_LOCKED),
  anomalies: diagram(ANOMALIES),
  tokenBucket: diagram(TOKEN_BUCKET),
  leakyBucket: diagram(LEAKY_BUCKET),
  slidingWindow: diagram(SLIDING_WINDOW),
  roundRobin: diagram(ROUND_ROBIN),
  leastConnections: diagram(LEAST_CONNECTIONS),
  stubJourney: diagram(STUB_JOURNEY),
  encodeHello: diagram(ENCODE_HELLO),
  varint: diagram(VARINT),
  tcpDelivery: diagram(TCP_DELIVERY),
  http2Multiplex: diagram(HTTP2_MULTIPLEX),
  sameFeature: diagram(SAME_FEATURE),
  codegen: diagram(CODEGEN),
  unaryCall: diagram(UNARY_CALL),
  serverStream: diagram(SERVER_STREAM),
  clientStream: diagram(CLIENT_STREAM),
  bidiStream: diagram(BIDI_STREAM),
  lostResponse: diagram(LOST_RESPONSE),
}
