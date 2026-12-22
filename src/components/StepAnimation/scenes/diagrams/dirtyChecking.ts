import type { DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/dirtyChecking.ts.
// viewBox 420 × 272: the persistence context (entity + snapshot) on top, the database row below.

const CHIP_Y = 254
const MANAGED = { entity: 'scenes.dirtyChecking.managed' }
const NEW = ['id = 42', 'status = NEW']
const PAID = ['id = 42', 'status = PAID']
const ROW_NEW = 'orders · id = 42 · status = NEW'
const ROW_PAID = 'orders · id = 42 · status = PAID'

export const DIRTY_CHECKING: DiagramSpec = {
  height: 272,
  label: 'scenes.dirtyChecking.label',
  boxes: [
    { id: 'pc', x: 14, y: 14, w: 392, h: 122, kind: 'zone', title: 'scenes.jpaLayers.context' },
    { id: 'entity', x: 30, y: 40, w: 170, h: 80, kind: 'cell', title: 'scenes.dirtyChecking.entity', text: NEW },
    { id: 'snapshot', x: 220, y: 40, w: 170, h: 80, kind: 'cell', title: 'scenes.dirtyChecking.snapshot', text: NEW },
    { id: 'db', x: 14, y: 166, w: 392, h: 66, kind: 'zone', title: 'scenes.words.database' },
    { id: 'row', x: 30, y: 188, w: 360, h: 32, kind: 'cell', text: ROW_NEW },
  ],
  frames: [
    {
      hide: ['entity', 'snapshot'],
      tone: { pc: 'accent' },
      chips: [{ x: 210, y: CHIP_Y, text: '@Transactional pay(42)', tone: 'accent' }],
    },
    {
      label: MANAGED,
      tone: { pc: 'accent', entity: 'accent', snapshot: 'muted' },
      arrows: [{ from: 'row.t', to: 'entity.b' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'select … from orders where id = 42', tone: 'accent' }],
    },
    {
      label: MANAGED,
      tone: { pc: 'accent', entity: 'accent', snapshot: 'muted' },
      text: { entity: PAID },
      chips: [{ x: 210, y: CHIP_Y, text: 'order.setStatus("PAID")', tone: 'accent' }],
    },
    {
      label: MANAGED,
      tone: { pc: 'accent', entity: 'bad', snapshot: 'bad' },
      text: { entity: PAID },
      arrows: [{ from: 'entity.r', to: 'snapshot.l', tone: 'bad' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'flush: "NEW" ≠ "PAID"', tone: 'bad' }],
    },
    {
      label: MANAGED,
      tone: { pc: 'accent', entity: 'ok', snapshot: 'muted', row: 'ok' },
      text: { entity: PAID, row: ROW_PAID },
      arrows: [{ from: 'entity.b', to: 'row.t', tone: 'ok' }],
      chips: [{ x: 210, y: CHIP_Y, text: "update orders set …, status='PAID' where id=42", tone: 'ok' }],
    },
    {
      hide: ['snapshot'],
      tone: { pc: 'muted', entity: 'muted', db: 'ok', row: 'ok' },
      text: { entity: PAID, row: ROW_PAID },
      label: { entity: 'scenes.dirtyChecking.detached' },
      chips: [{ x: 210, y: CHIP_Y, text: 'COMMIT', tone: 'ok' }],
    },
  ],
}
