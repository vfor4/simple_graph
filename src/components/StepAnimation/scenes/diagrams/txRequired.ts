import type { DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/txRequired.ts.
// viewBox 420 × 290: one physical transaction holding two logical scopes and the rollback-only flag,
// the database below.

const CHIP_Y = 270
const FALSE = 'rollbackOnly = false'
const TRUE = 'rollbackOnly = true'

export const TX_REQUIRED: DiagramSpec = {
  height: 290,
  label: 'scenes.txRequired.label',
  boxes: [
    { id: 'phys', x: 14, y: 14, w: 392, h: 152, kind: 'zone', title: 'scenes.txRequired.physical' },
    { id: 'outer', x: 30, y: 40, w: 170, h: 64, title: 'scenes.txRequired.outer', text: 'place()' },
    { id: 'inner', x: 220, y: 40, w: 170, h: 64, title: 'scenes.txRequired.inner', text: 'tryReserve()' },
    { id: 'flag', x: 220, y: 118, w: 170, h: 34, kind: 'cell', text: FALSE },
    { id: 'db', x: 14, y: 186, w: 392, h: 64, kind: 'zone', title: 'scenes.words.database' },
    { id: 'row', x: 30, y: 208, w: 170, h: 32, kind: 'cell', text: 'orders · id = 42' },
  ],
  frames: [
    {
      hide: ['inner', 'row'],
      tone: { phys: 'accent', outer: 'accent' },
      label: { outer: 'scenes.words.active' },
      chips: [{ x: 210, y: CHIP_Y, text: 'getTransaction() → new, conn#1', tone: 'accent' }],
    },
    {
      hide: ['inner'],
      tone: { phys: 'accent', outer: 'accent', row: 'accent' },
      label: { outer: 'scenes.words.active' },
      arrows: [{ from: 'outer.b', to: 'row.t' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'orders.save(order)', tone: 'accent' }],
    },
    {
      tone: { phys: 'accent', outer: 'accent', inner: 'accent', row: 'accent' },
      label: { outer: 'scenes.words.active', inner: 'scenes.txRequired.joined' },
      arrows: [{ from: 'outer.r', to: 'inner.l' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'getTransaction() → existing, conn#1', tone: 'accent' }],
    },
    {
      tone: { phys: 'bad', outer: 'accent', inner: 'bad', flag: 'bad', row: 'accent' },
      text: { flag: TRUE },
      label: { outer: 'scenes.words.active', inner: 'scenes.txRequired.joined' },
      arrows: [{ from: 'inner.b', to: 'flag.t', tone: 'bad' }],
      chips: [{ x: 210, y: CHIP_Y, text: 's.setRollbackOnly()', tone: 'bad' }],
    },
    {
      tone: { phys: 'bad', outer: 'accent', inner: 'muted', flag: 'bad', row: 'accent' },
      text: { flag: TRUE },
      label: { outer: 'scenes.words.active', inner: 'scenes.txRequired.finished' },
      chips: [{ x: 210, y: CHIP_Y, text: 'tryReserve() → return' }],
    },
    {
      hide: ['row'],
      tone: { phys: 'bad', outer: 'bad', inner: 'muted', flag: 'bad' },
      text: { flag: TRUE },
      label: { outer: 'scenes.words.rolledBack', inner: 'scenes.txRequired.finished' },
      arrows: [{ from: 'flag.l', to: 'outer.r', tone: 'bad', dashed: true }],
      chips: [{ x: 210, y: CHIP_Y, text: 'commit() → UnexpectedRollbackException', tone: 'bad' }],
    },
  ],
}
