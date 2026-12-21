import type { DArrow, DBox, DFrame, DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/threadStates.ts.
// viewBox 420 × 230: NEW → RUNNABLE → TERMINATED on top, the three waiting states below RUNNABLE.

const BOXES: DBox[] = [
  { id: 'new', x: 14, y: 40, w: 84, h: 44, text: 'NEW' },
  { id: 'runnable', x: 158, y: 40, w: 104, h: 44, text: 'RUNNABLE' },
  { id: 'terminated', x: 316, y: 40, w: 92, h: 44, text: 'TERMINATED' },
  { id: 'blocked', x: 14, y: 140, w: 112, h: 44, text: 'BLOCKED' },
  { id: 'waiting', x: 154, y: 140, w: 112, h: 44, text: 'WAITING' },
  { id: 'timed', x: 294, y: 140, w: 112, h: 44, text: 'TIMED_WAITING' },
]

/** The thread token sits on a box's top-left corner, clear of its text and arrows. */
const corner = (id: string) => {
  const box = BOXES.find((candidate) => candidate.id === id)!
  return [box.x + 6, box.y] as const
}

/** RUNNABLE ⇄ one of the bottom states: solid going down, dashed coming back. */
const detour = (id: string): DArrow[] => {
  const box = BOXES.find((candidate) => candidate.id === id)!
  const center = box.x + box.w / 2
  return [
    { from: [198, 84], to: [center - 14, 140] },
    { from: [center + 14, 140], to: [222, 84], tone: 'neutral', dashed: true },
  ]
}

const at = (id: string, chip: string, extra: Partial<DFrame> = {}): DFrame => ({
  tone: { [id]: 'accent' },
  tokens: [{ id: 't', at: corner(id), text: 't' }],
  chips: [{ x: 210, y: 212, text: chip }],
  ...extra,
})

export const THREAD_STATES: DiagramSpec = {
  height: 230,
  label: 'scenes.threadStates.label',
  boxes: BOXES,
  frames: [
    at('new', 'new Thread(task)'),
    at('runnable', 't.start()', { arrows: [{ from: 'new.r', to: 'runnable.l' }] }),
    at('blocked', 'synchronized (lock) { … }', { arrows: detour('blocked') }),
    at('waiting', 'lock.wait()', { arrows: detour('waiting') }),
    at('timed', 'Thread.sleep(100)', { arrows: detour('timed') }),
    {
      tone: { terminated: 'accent' },
      tokens: [{ id: 't', at: corner('terminated'), text: 't', tone: 'muted' }],
      arrows: [{ from: 'runnable.r', to: 'terminated.l' }],
      chips: [{ x: 210, y: 212, text: 't.start() → IllegalThreadStateException', tone: 'bad' }],
    },
  ],
}
