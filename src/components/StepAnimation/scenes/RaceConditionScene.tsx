import type { SceneProps } from '.'
import { TwoThreadsScene, type TwoThreadsFrame } from './TwoThreadsScene'

// Steps follow the captions in src/content/animations/raceCondition.ts.
const FRAMES: TwoThreadsFrame[] = [
  { a: { lines: ['hit()'] }, b: { lines: ['hit()'] }, memory: 'hits = 5' },
  { a: { lines: ['reg = 5'], tone: 'accent' }, b: { lines: ['hit()'] }, memory: 'hits = 5', arrow: { thread: 'a', kind: 'read' } },
  { a: { lines: ['reg = 5'] }, b: { lines: ['reg = 5'], tone: 'accent' }, memory: 'hits = 5', arrow: { thread: 'b', kind: 'read' } },
  {
    a: { lines: ['reg + 1 → 6'], tone: 'accent' }, b: { lines: ['reg = 5'] },
    memory: 'hits = 6', memoryTone: 'accent', arrow: { thread: 'a', kind: 'write' },
  },
  {
    a: { lines: ['reg + 1 → 6'], tone: 'muted' }, b: { lines: ['reg + 1 → 6'], tone: 'bad' },
    memory: 'hits = 6', memoryTone: 'bad', arrow: { thread: 'b', kind: 'write', tone: 'bad' },
    result: { text: '2 × hit() → hits = 6', tone: 'bad' },
  },
  {
    a: { lines: ['incrementAndGet()', '→ 6'], tone: 'ok' }, b: { lines: ['incrementAndGet()', '→ 7'], tone: 'ok' },
    memory: 'hits = 7', memoryTone: 'ok',
    result: { text: '2 × hit() → hits = 7', tone: 'ok' },
  },
]

export function RaceConditionScene({ step }: SceneProps) {
  return <TwoThreadsScene step={step} frames={FRAMES} />
}
