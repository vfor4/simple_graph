import type { DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/txLifecycle.ts.
// viewBox 420 × 304: the current thread (method, repository, bound resources) on the left,
// the transaction manager and the connection pool on the right, the database below.

const CHIP_Y = 286
const IN_POOL = [334, 178] as const
const IN_MANAGER = [334, 74] as const
const BOUND = [132, 178] as const
const BEFORE = 'from: 100 · to: 0'
const AFTER = 'from: 50 · to: 50'

export const TX_LIFECYCLE: DiagramSpec = {
  height: 304,
  label: 'scenes.txLifecycle.label',
  boxes: [
    { id: 'thread', x: 14, y: 14, w: 236, h: 190, kind: 'zone', title: 'scenes.txLifecycle.thread' },
    { id: 'method', x: 30, y: 40, w: 204, h: 40, text: 'transfer(from, to, 50)' },
    { id: 'repo', x: 30, y: 92, w: 204, h: 40, text: 'accounts.withdraw(...)' },
    { id: 'bound', x: 30, y: 144, w: 204, h: 48, kind: 'cell', title: 'scenes.txLifecycle.bound' },
    { id: 'tm', x: 262, y: 40, w: 144, h: 56, title: 'scenes.txLifecycle.manager' },
    { id: 'pool', x: 262, y: 144, w: 144, h: 60, title: 'scenes.txLifecycle.pool' },
    { id: 'db', x: 14, y: 222, w: 392, h: 44, title: 'scenes.words.database', text: BEFORE },
  ],
  frames: [
    {
      tone: { method: 'accent' },
      tokens: [{ id: 'conn', at: IN_POOL, text: 'conn#1', tone: 'neutral' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'def.setIsolationLevel(REPEATABLE_READ)', tone: 'accent' }],
    },
    {
      tone: { method: 'accent', tm: 'accent' },
      arrows: [{ from: 'method.r', to: 'tm.l' }, { from: 'pool.t', to: 'tm.b' }],
      tokens: [{ id: 'conn', at: IN_MANAGER, text: 'conn#1' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'tm.getTransaction(def) → conn.setAutoCommit(false)', tone: 'accent' }],
    },
    {
      tone: { method: 'accent', tm: 'muted', thread: 'accent', bound: 'accent' },
      arrows: [{ from: 'tm.l', to: 'bound.r' }],
      tokens: [{ id: 'conn', at: BOUND, text: 'conn#1' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'bindResource(dataSource, conn#1)', tone: 'accent' }],
    },
    {
      tone: { method: 'muted', repo: 'accent', thread: 'accent', bound: 'accent', db: 'accent' },
      text: { db: AFTER },
      arrows: [{ from: 'repo.b', to: 'bound.t' }, { from: 'bound.b', to: 'db.t' }],
      tokens: [{ id: 'conn', at: BOUND, text: 'conn#1' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'update accounts set balance = … where id = ?', tone: 'accent' }],
    },
    {
      tone: { method: 'muted', repo: 'muted', tm: 'ok', thread: 'accent', bound: 'ok', db: 'ok' },
      text: { db: AFTER },
      arrows: [{ from: 'tm.l', to: 'bound.r', tone: 'ok' }, { from: 'bound.b', to: 'db.t', tone: 'ok' }],
      tokens: [{ id: 'conn', at: BOUND, text: 'conn#1', tone: 'ok' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'tm.commit(status) → conn#1.commit()', tone: 'ok' }],
    },
    {
      tone: { method: 'muted', repo: 'muted', db: 'ok' },
      text: { db: AFTER },
      arrows: [{ from: 'bound.r', to: 'pool.l', tone: 'muted' }],
      tokens: [{ id: 'conn', at: IN_POOL, text: 'conn#1', tone: 'neutral' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'unbindResource(dataSource) · conn.close()' }],
    },
  ],
}
