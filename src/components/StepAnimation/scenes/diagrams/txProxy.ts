import type { DiagramSpec } from '../DiagramScene'

// Steps follow the captions in src/content/animations/txProxy.ts.
// viewBox 420 × 252: caller → proxy (TransactionInterceptor) → target, the transaction manager below the proxy.

const CHIP_Y = 234
const ATTR = ['@Transactional', 'propagation = REQUIRED']

export const TX_PROXY: DiagramSpec = {
  height: 252,
  label: 'scenes.txProxy.label',
  boxes: [
    { id: 'caller', x: 14, y: 62, w: 84, h: 56, title: 'scenes.txProxy.caller', text: 'place()' },
    { id: 'proxy', x: 110, y: 14, w: 200, h: 134, kind: 'zone', title: 'scenes.txProxy.proxy' },
    { id: 'icpt', x: 122, y: 40, w: 176, h: 96, title: 'scenes.txProxy.interceptor' },
    { id: 'target', x: 322, y: 62, w: 84, h: 56, title: 'scenes.txProxy.target', text: 'place()' },
    { id: 'tm', x: 122, y: 166, w: 176, h: 46, title: 'scenes.txLifecycle.manager' },
  ],
  frames: [
    {
      tone: { caller: 'accent', proxy: 'accent', icpt: 'accent' },
      text: { icpt: 'invoke(place)' },
      arrows: [{ from: 'caller.r', to: 'icpt.l' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'orderService.place(order)', tone: 'accent' }],
    },
    {
      tone: { caller: 'muted', proxy: 'accent', icpt: 'accent' },
      text: { icpt: ATTR },
      chips: [{ x: 210, y: CHIP_Y, text: 'attributes.get(method, targetClass)', tone: 'accent' }],
    },
    {
      tone: { caller: 'muted', proxy: 'accent', icpt: 'accent', tm: 'accent' },
      text: { icpt: ATTR, tm: 'getTransaction(attr)' },
      arrows: [{ from: 'icpt.b', to: 'tm.t' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'bindResource(dataSource, conn#1)', tone: 'accent' }],
    },
    {
      tone: { caller: 'muted', proxy: 'accent', icpt: 'muted', tm: 'accent', target: 'accent' },
      text: { icpt: 'call.proceed()', tm: 'conn#1' },
      label: { tm: 'scenes.words.active' },
      arrows: [{ from: 'icpt.r', to: 'target.l' }],
      chips: [{ x: 210, y: CHIP_Y, text: 'orders.save(order) → conn#1', tone: 'accent' }],
    },
    {
      tone: { caller: 'ok', proxy: 'ok', icpt: 'ok', tm: 'ok', target: 'ok' },
      text: { icpt: 'tm.commit(status)', tm: 'commit(status)', target: 'return' },
      label: { tm: 'scenes.words.committed' },
      arrows: [{ from: 'icpt.b', to: 'tm.t', tone: 'ok' }, { from: 'icpt.l', to: 'caller.r', tone: 'ok', dashed: true }],
      chips: [{ x: 210, y: CHIP_Y, text: 'return result', tone: 'ok' }],
    },
    {
      tone: { caller: 'bad', proxy: 'bad', icpt: 'bad', tm: 'bad', target: 'bad' },
      text: { icpt: ['RuntimeException', 'rollbackOn(ex) = true'], tm: 'rollback(status)', target: 'throw' },
      label: { tm: 'scenes.words.rolledBack' },
      arrows: [{ from: 'icpt.b', to: 'tm.t', tone: 'bad' }, { from: 'icpt.l', to: 'caller.r', tone: 'bad', dashed: true }],
      chips: [{ x: 210, y: CHIP_Y, text: 'tm.rollback(status); throw ex', tone: 'bad' }],
    },
    {
      tone: { caller: 'bad', proxy: 'accent', icpt: 'accent', tm: 'ok', target: 'bad' },
      text: { icpt: ['IOException', 'rollbackOn(ex) = false'], tm: 'commit(status)', target: 'throw' },
      label: { tm: 'scenes.words.committed' },
      arrows: [{ from: 'icpt.b', to: 'tm.t', tone: 'ok' }, { from: 'icpt.l', to: 'caller.r', tone: 'bad', dashed: true }],
      chips: [{ x: 210, y: CHIP_Y, text: 'tm.commit(status); throw ex', tone: 'bad' }],
    },
  ],
}
