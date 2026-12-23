import type { TopicAnimation } from '../types'
import { anomaliesAnimation } from './anomalies'
import { casLoopAnimation } from './casLoop'
import { dirtyCheckingAnimation } from './dirtyChecking'
import { hashMapAnimation } from './hashMap'
import { jpaLayersAnimation } from './jpaLayers'
import { leakyBucketAnimation } from './leakyBucket'
import { leastConnectionsAnimation } from './leastConnections'
import { mvccAnimation } from './mvcc'
import { proxyAnimation } from './proxy'
import { raceConditionAnimation } from './raceCondition'
import { roundRobinAnimation } from './roundRobin'
import { requiresNewAnimation } from './requiresNew'
import { skipLockedAnimation } from './skipLocked'
import { slidingWindowAnimation } from './slidingWindow'
import { streamsLazinessAnimation } from './streamsLaziness'
import { stringPoolAnimation } from './stringPool'
import { synchronizedAnimation } from './synchronized'
import { threadMemoryAnimation } from './threadMemory'
import { threadStatesAnimation } from './threadStates'
import { tokenBucketAnimation } from './tokenBucket'
import { txLifecycleAnimation } from './txLifecycle'
import { txProxyAnimation } from './txProxy'
import { txRequiredAnimation } from './txRequired'
import { stubJourneyAnimation } from './stubJourney'
import { encodeHelloAnimation } from './encodeHello'
import { varintAnimation } from './varint'
import { tcpDeliveryAnimation } from './tcpDelivery'
import { http2MultiplexAnimation } from './http2Multiplex'
import { sameFeatureAnimation } from './sameFeature'
import { codegenAnimation } from './codegen'
import { bidiStreamAnimation, clientStreamAnimation, serverStreamAnimation, unaryCallAnimation } from './callKinds'
import { lostResponseAnimation } from './lostResponse'

/**
 * Topic id → animation, or several (shown with a switcher; each needs a `name`).
 * Animations stay in code for now; everything else comes from content/.
 */
export const ANIMATIONS: Record<string, TopicAnimation | TopicAnimation[]> = {
  synchronized: synchronizedAnimation,
  string: stringPoolAnimation,
  'java-memory-model': threadMemoryAnimation,
  hashmap: hashMapAnimation,
  'race-condition': raceConditionAnimation,
  'atomics-cas': casLoopAnimation,
  'aop-proxies': proxyAnimation,
  mvcc: mvccAnimation,
  streams: streamsLazinessAnimation,
  thread: threadStatesAnimation,
  'programmatic-transactions': [txLifecycleAnimation, txRequiredAnimation, requiresNewAnimation],
  transactional: txProxyAnimation,
  'jpa-hibernate-spring-data': [jpaLayersAnimation, dirtyCheckingAnimation],
  'row-locking': skipLockedAnimation,
  'isolation-levels': anomaliesAnimation,
  'rate-limiting': [tokenBucketAnimation, leakyBucketAnimation, slidingWindowAnimation],
  'load-balancing': [roundRobinAnimation, leastConnectionsAnimation],
  'rpc-idea': stubJourneyAnimation,
  serialization: [encodeHelloAnimation, varintAnimation],
  'tcp-http': [tcpDeliveryAnimation, http2MultiplexAnimation],
  'rpc-vs-rest': sameFeatureAnimation,
  grpc: codegenAnimation,
  'grpc-streaming': [unaryCallAnimation, serverStreamAnimation, clientStreamAnimation, bidiStreamAnimation],
  'remote-failures': lostResponseAnimation,
}
