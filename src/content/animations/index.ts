import type { TopicAnimation } from '../types'
import { anomaliesAnimation } from './anomalies'
import { casLoopAnimation } from './casLoop'
import { hashMapAnimation } from './hashMap'
import { mvccAnimation } from './mvcc'
import { proxyAnimation } from './proxy'
import { raceConditionAnimation } from './raceCondition'
import { requiresNewAnimation } from './requiresNew'
import { skipLockedAnimation } from './skipLocked'
import { streamsLazinessAnimation } from './streamsLaziness'
import { stringPoolAnimation } from './stringPool'
import { synchronizedAnimation } from './synchronized'
import { threadMemoryAnimation } from './threadMemory'
import { threadStatesAnimation } from './threadStates'
import { tokenBucketAnimation } from './tokenBucket'

/** Topic id → animation. Animations stay in code for now; everything else comes from content/. */
export const ANIMATIONS: Record<string, TopicAnimation> = {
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
  transactional: requiresNewAnimation,
  'row-locking': skipLockedAnimation,
  'isolation-levels': anomaliesAnimation,
  'rate-limiting': tokenBucketAnimation,
}
