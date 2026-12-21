import type { DArrow, DiagramSpec } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/anomalies.ts.
// viewBox 420 × 244: transactions T1 and T2 on top, the database between them, the isolation level below.

/** The database answering T1's read. */
const readT1 = (tone: Tone = 'accent'): DArrow => ({ from: [170, 132], to: 't1.b', tone })
const writeT2 = (tone: Tone = 'accent'): DArrow => ({ from: 't2.b', to: [250, 132], tone })

export const ANOMALIES: DiagramSpec = {
  height: 244,
  label: 'scenes.anomalies.label',
  boxes: [
    { id: 't1', x: 14, y: 16, w: 164, h: 66, title: 'scenes.anomalies.t1' },
    { id: 't2', x: 242, y: 16, w: 164, h: 66, title: 'scenes.anomalies.t2' },
    { id: 'snapshot', x: 14, y: 94, w: 110, h: 26, kind: 'cell', text: 'snapshot: 100' },
    { id: 'db', x: 130, y: 132, w: 160, h: 56, title: 'scenes.words.database' },
    { id: 'level', x: 50, y: 206, w: 320, h: 26, kind: 'pill' },
  ],
  frames: [
    {
      hide: ['snapshot'],
      tone: { t1: 'accent', t2: 'muted' },
      text: { t1: ['SELECT balance', '→ 100'], db: 'balance = 100', level: 'READ COMMITTED' },
      arrows: [readT1()],
    },
    {
      hide: ['snapshot'],
      tone: { t2: 'accent', db: 'accent' },
      text: { t1: ['SELECT balance', '→ 100'], t2: ['UPDATE balance = 50', 'COMMIT'], db: 'balance = 50', level: 'READ COMMITTED' },
      arrows: [writeT2()],
    },
    {
      hide: ['snapshot'],
      tone: { t1: 'bad', t2: 'muted', level: 'bad' },
      text: { t1: ['SELECT balance', '→ 50'], t2: 'COMMIT', db: 'balance = 50', level: 'READ COMMITTED' },
      arrows: [readT1('bad')],
    },
    {
      tone: { t1: 'ok', t2: 'muted', snapshot: 'ok', level: 'ok' },
      text: { t1: ['SELECT balance', '→ 100'], t2: 'COMMIT', db: 'balance = 50', level: 'REPEATABLE READ' },
      arrows: [{ from: 'snapshot.t', to: [69, 82], tone: 'ok' }],
    },
    {
      hide: ['snapshot'],
      tone: { t1: 'bad', t2: 'accent' },
      text: {
        t1: ['count(*) → 10', 'count(*) → 11'], t2: ['INSERT INTO orders', 'COMMIT'], db: 'orders today = 11',
        level: 'READ COMMITTED: 11 · REPEATABLE READ: 10',
      },
      arrows: [writeT2(), readT1('bad')],
    },
    {
      hide: ['snapshot'],
      tone: { t1: 'bad', t2: 'bad', db: 'bad', level: 'ok' },
      text: { t1: ['on call = 2', 'Ann → off call'], t2: ['on call = 2', 'Bob → off call'], db: 'on call = 0', level: 'SERIALIZABLE → 40001, retry' },
      arrows: [{ from: 't1.b', to: [170, 132], tone: 'bad' }, writeT2('bad')],
    },
  ],
}
