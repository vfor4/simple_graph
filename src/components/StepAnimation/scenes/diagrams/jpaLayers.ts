import type { DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/jpaLayers.ts.
// viewBox 420 × 322: the layers stacked on the left, Hibernate's persistence context on the right.

const TOKEN_X = 208
const at = (y: number) => [TOKEN_X, y + 30] as const
const CHIP_Y = 304
const NO_ROWS = 'count(orders) = 0'
const ONE_ROW = 'count(orders) = 1'
const EMPTY = '[ ]'

export const JPA_LAYERS: DiagramSpec = {
  height: 322,
  label: 'scenes.jpaLayers.label',
  boxes: [
    { id: 'repo', x: 14, y: 14, w: 230, h: 44, title: 'scenes.jpaLayers.springData', text: 'orders.save(order)', align: 'start' },
    { id: 'em', x: 14, y: 70, w: 230, h: 44, title: 'scenes.jpaLayers.jpa', text: 'entityManager.persist()', align: 'start' },
    { id: 'session', x: 14, y: 126, w: 230, h: 44, title: 'scenes.jpaLayers.hibernate', text: 'session.persist()', align: 'start' },
    { id: 'jdbc', x: 14, y: 182, w: 230, h: 44, title: 'scenes.jpaLayers.jdbc', text: 'ps.executeUpdate()', align: 'start' },
    { id: 'db', x: 14, y: 238, w: 230, h: 44, title: 'scenes.words.database', text: NO_ROWS, align: 'start' },
    { id: 'pc', x: 258, y: 100, w: 148, h: 112, kind: 'zone', title: 'scenes.jpaLayers.context' },
    { id: 'queue', x: 268, y: 150, w: 128, h: 48, kind: 'cell', title: 'scenes.jpaLayers.queue', text: EMPTY },
  ],
  arrows: [
    { from: 'repo.b', to: 'em.t', tone: 'muted' },
    { from: 'em.b', to: 'session.t', tone: 'muted' },
    { from: 'session.b', to: 'jdbc.t', tone: 'muted' },
    { from: 'jdbc.b', to: 'db.t', tone: 'muted' },
  ],
  frames: [
    {
      hide: ['pc', 'queue'],
      tone: { repo: 'accent' },
      tokens: [{ id: 'order', at: at(14), text: 'order' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'SimpleJpaRepository.save(order)', tone: 'accent' }],
    },
    {
      hide: ['pc', 'queue'],
      tone: { repo: 'muted', em: 'accent' },
      arrows: [{ from: 'repo.b', to: 'em.t' }],
      tokens: [{ id: 'order', at: at(70), text: 'order' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'isNew(order) → persist()', tone: 'accent' }],
    },
    {
      tone: { repo: 'muted', em: 'muted', session: 'accent', pc: 'accent', queue: 'accent' },
      text: { queue: '[ insert(order) ]' },
      arrows: [{ from: 'session.r', to: 'queue.l' }],
      tokens: [{ id: 'order', at: [332, 128], text: 'order', tone: 'ok' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'session.persist(order)', tone: 'accent' }],
    },
    {
      tone: { repo: 'muted', em: 'muted', session: 'muted', pc: 'accent', jdbc: 'accent' },
      text: { queue: EMPTY },
      arrows: [{ from: 'queue.l', to: 'jdbc.r' }],
      tokens: [
        { id: 'order', at: [332, 128], text: 'order', tone: 'ok' },
        { id: 'sql', at: at(182), text: 'INSERT' },
      ],
      chips: [{ x: 210, y: CHIP_Y, text: 'tx.commit() → session.flush()', tone: 'accent' }],
    },
    {
      tone: { repo: 'muted', em: 'muted', session: 'muted', jdbc: 'muted', db: 'accent' },
      text: { queue: EMPTY, db: ONE_ROW },
      arrows: [{ from: 'jdbc.b', to: 'db.t' }],
      tokens: [
        { id: 'order', at: [332, 128], text: 'order', tone: 'ok' },
        { id: 'sql', at: at(238), text: 'INSERT' },
      ],
      chips: [{ x: 210, y: CHIP_Y, text: 'insert into orders (…) values (…)', tone: 'accent' }],
    },
    {
      tone: { repo: 'ok', em: 'ok', session: 'ok', jdbc: 'ok', db: 'ok', pc: 'ok' },
      text: { queue: EMPTY, db: ONE_ROW },
      tokens: [{ id: 'order', at: [332, 128], text: 'order', tone: 'ok' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'COMMIT', tone: 'ok' }],
    },
  ],
}
