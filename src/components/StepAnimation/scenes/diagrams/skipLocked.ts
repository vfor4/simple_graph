import type { DBox, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/skipLocked.ts.
// viewBox 420 × 250: workers A and B on top, the jobs table as four groups of ten rows below.

const GROUPS = ['1–10', '11–20', '21–30', '31–40']
const group = (index: number) => `g${index}`
const jobs = (status: string) => (index: number) => [GROUPS[index], status]

const BOXES: DBox[] = [
  { id: 'a', x: 14, y: 16, w: 160, h: 62, title: 'scenes.skipLocked.workerA' },
  { id: 'b', x: 246, y: 16, w: 160, h: 62, title: 'scenes.skipLocked.workerB' },
  { id: 'jobs', x: 14, y: 116, w: 392, h: 94, kind: 'zone', title: 'scenes.skipLocked.jobs' },
  ...GROUPS.map((_, index): DBox => ({
    id: group(index), x: 26 + index * 96, y: 146, w: 86, h: 46, kind: 'cell', text: jobs('PENDING')(index),
  })),
]

/** A lock on a job group: the worker's letter on the group's top-left corner, clear of the arrows. */
const lock = (worker: 'a' | 'b', index: number, tone: Tone = 'accent'): DToken =>
  ({ id: `lock-${worker}`, at: [26 + index * 96 + 10, 146], text: worker.toUpperCase(), tone })

const CHIP_Y = 232

export const SKIP_LOCKED: DiagramSpec = {
  height: 250,
  label: 'scenes.skipLocked.label',
  boxes: BOXES,
  frames: [
    {
      tone: { a: 'accent', b: 'bad', g0: 'accent' },
      text: { a: 'FOR UPDATE', b: 'FOR UPDATE' },
      label: { b: 'scenes.words.waiting' },
      arrows: [{ from: 'a.b', to: 'g0.t' }, { from: 'b.b', to: [92, 146], tone: 'bad', dashed: true }],
      tokens: [lock('a', 0)],
      chips: [{ x: 210, y: CHIP_Y, text: 'LIMIT 10 FOR UPDATE', tone: 'bad' }],
    },
    {
      tone: { a: 'accent', b: 'accent', g0: 'accent', g1: 'accent' },
      text: { a: 'SKIP LOCKED', b: 'SKIP LOCKED' },
      arrows: [{ from: 'a.b', to: 'g0.t' }, { from: 'b.b', to: 'g1.t' }],
      tokens: [lock('a', 0), lock('b', 1)],
      chips: [{ x: 210, y: CHIP_Y, text: 'LIMIT 10 FOR UPDATE SKIP LOCKED', tone: 'ok' }],
    },
    {
      tone: { a: 'ok', b: 'accent', g0: 'ok', g1: 'accent' },
      text: { a: 'COMMIT', b: 'SKIP LOCKED', g0: jobs('DONE')(0) },
      arrows: [{ from: 'b.b', to: 'g1.t' }],
      tokens: [lock('b', 1)],
      chips: [{ x: 210, y: CHIP_Y, text: "UPDATE jobs SET status = 'DONE' … COMMIT", tone: 'ok' }],
    },
    {
      tone: { a: 'muted', b: 'bad', g0: 'ok' },
      text: { a: 'COMMIT', b: 'ROLLBACK', g0: jobs('DONE')(0) },
      label: { b: 'scenes.skipLocked.crashed' },
      chips: [{ x: 210, y: CHIP_Y, text: "11–20: status = 'PENDING'", tone: 'accent' }],
    },
  ],
}
