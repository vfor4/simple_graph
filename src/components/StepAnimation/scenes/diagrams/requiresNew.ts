import type { DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/requiresNew.ts.
// viewBox 420 × 262: the caller's transaction T1 and the REQUIRES_NEW one T2 on top, the two tables below.

const ACTIVE = 'scenes.words.active'
const SUSPENDED = 'scenes.words.suspended'
const COMMITTED = 'scenes.words.committed'
const ROLLED_BACK = 'scenes.words.rolledBack'
const CHIP_Y = 244

export const REQUIRES_NEW: DiagramSpec = {
  height: 262,
  label: 'scenes.requiresNew.label',
  boxes: [
    { id: 't1', x: 14, y: 16, w: 180, h: 68, title: 'scenes.requiresNew.outer', text: 'T1 · place()' },
    { id: 't2', x: 226, y: 16, w: 180, h: 68, title: 'scenes.requiresNew.inner', text: 'T2 · record()' },
    { id: 'db', x: 14, y: 124, w: 392, h: 98, kind: 'zone', title: 'scenes.words.database' },
    { id: 'audit', x: 30, y: 156, w: 170, h: 44, kind: 'cell', text: ['audit', '"attempt 42"'] },
    { id: 'order', x: 220, y: 156, w: 170, h: 44, kind: 'cell', text: ['orders', 'id = 42'] },
  ],
  frames: [
    {
      hide: ['t2', 'audit', 'order'],
      tone: { t1: 'accent' },
      label: { t1: ACTIVE },
      chips: [{ x: 210, y: CHIP_Y, text: 'place(order)', tone: 'accent' }],
    },
    {
      hide: ['audit', 'order'],
      tone: { t1: 'muted', t2: 'accent' },
      label: { t1: SUSPENDED, t2: ACTIVE },
      arrows: [{ from: 't1.r', to: 't2.l' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'propagation = REQUIRES_NEW', tone: 'accent' }],
    },
    {
      hide: ['order'],
      tone: { t1: 'muted', t2: 'ok', audit: 'ok' },
      label: { t1: SUSPENDED, t2: COMMITTED },
      arrows: [{ from: 't2.b', to: 'audit.t', tone: 'ok' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'insert into audit … → COMMIT', tone: 'ok' }],
    },
    {
      tone: { t1: 'accent', t2: 'muted', audit: 'ok', order: 'accent' },
      label: { t1: ACTIVE, t2: COMMITTED },
      arrows: [{ from: 't1.b', to: 'order.t' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'orders.save(order)', tone: 'accent' }],
    },
    {
      tone: { t1: 'bad', t2: 'muted', audit: 'ok', order: 'bad' },
      label: { t1: ROLLED_BACK, t2: COMMITTED },
      arrows: [{ from: 't1.b', to: 'order.t', tone: 'bad', dashed: true }],
      chips: [{ x: 210, y: CHIP_Y, text: 'throw new PaymentDeclinedException()', tone: 'bad' }],
    },
    {
      hide: ['order'],
      tone: { t1: 'bad', t2: 'ok', audit: 'ok' },
      label: { t1: ROLLED_BACK, t2: COMMITTED },
      chips: [{ x: 210, y: CHIP_Y, text: 'audit: 1 row · orders: 0 rows' }],
    },
  ],
}
