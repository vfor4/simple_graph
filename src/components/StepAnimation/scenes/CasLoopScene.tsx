import type { SceneProps } from '.'
import { TwoThreadsScene, type TwoThreadsFrame } from './TwoThreadsScene'

// Steps follow the captions in src/content/animations/casLoop.ts.
const FRAMES: TwoThreadsFrame[] = [
  { a: { lines: ['recordMax(8)'] }, b: { lines: ['recordMax(7)'] }, memory: 'max = 5' },
  {
    a: { lines: ['recordMax(8)', 'current = 5'], tone: 'accent' }, b: { lines: ['recordMax(7)'] },
    memory: 'max = 5', arrow: { thread: 'a', kind: 'read' },
  },
  {
    a: { lines: ['recordMax(8)', 'current = 5'] }, b: { lines: ['recordMax(7)', 'current = 5'], tone: 'accent' },
    memory: 'max = 5', arrow: { thread: 'b', kind: 'read' },
  },
  {
    a: { lines: ['recordMax(8)', 'current = 5'] }, b: { lines: ['recordMax(7)', 'CAS(5, 7) ✓'], tone: 'ok' },
    memory: 'max = 7', memoryTone: 'accent', arrow: { thread: 'b', kind: 'cas', tone: 'ok' },
    result: { text: 'compareAndSet(5, 7) → true', tone: 'ok' },
  },
  {
    a: { lines: ['recordMax(8)', 'CAS(5, 8) ✗'], tone: 'bad' }, b: { lines: ['return'], tone: 'muted' },
    memory: 'max = 7', arrow: { thread: 'a', kind: 'cas', tone: 'bad' },
    result: { text: 'compareAndSet(5, 8) → false', tone: 'bad' },
  },
  {
    a: { lines: ['recordMax(8)', 'current = 7'], tone: 'accent' }, b: { lines: ['return'], tone: 'muted' },
    memory: 'max = 7', arrow: { thread: 'a', kind: 'read' },
  },
  {
    a: { lines: ['recordMax(8)', 'CAS(7, 8) ✓'], tone: 'ok' }, b: { lines: ['return'], tone: 'muted' },
    memory: 'max = 8', memoryTone: 'ok', arrow: { thread: 'a', kind: 'cas', tone: 'ok' },
    result: { text: 'compareAndSet(7, 8) → true', tone: 'ok' },
  },
]

export function CasLoopScene({ step }: SceneProps) {
  return <TwoThreadsScene step={step} frames={FRAMES} />
}
