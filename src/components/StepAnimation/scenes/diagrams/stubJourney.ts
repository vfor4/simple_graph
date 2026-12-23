import type { DArrow, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/stubJourney.ts.
// viewBox 420 × 250: the client machine on the left (your code above its stub), the server
// machine on the right (the real add() above its stub), the network along the bottom.
// The bytes use a made-up format (name length, name, then the arguments), not a real protocol.

const CALL_BYTES = '03 61 64 64 02 03'

const token = (at: DToken['at'], text: string, tone: Tone = 'accent'): DToken => ({ id: 'call', at, text, tone })
const arrow = (from: DArrow['from'], to: DArrow['to'], tone: Tone = 'accent'): DArrow => ({ from, to, tone })

// Token spots: between the boxes on each side, and at both ends of the network.
const CLIENT_GAP = [90, 97] as const
const SERVER_GAP = [330, 97] as const
const NET_LEFT = [90, 220] as const
const NET_RIGHT = [330, 220] as const

export const STUB_JOURNEY: DiagramSpec = {
  height: 250,
  label: 'scenes.stubJourney.label',
  boxes: [
    { id: 'clientZone', x: 10, y: 8, w: 160, h: 168, kind: 'zone', title: 'scenes.stubJourney.clientMachine' },
    { id: 'caller', x: 22, y: 32, w: 136, h: 48, label: 'scenes.stubJourney.yourCode', text: 'calc.add(2, 3)' },
    { id: 'clientStub', x: 22, y: 114, w: 136, h: 48, label: 'scenes.stubJourney.clientStub' },
    { id: 'serverZone', x: 250, y: 8, w: 160, h: 168, kind: 'zone', title: 'scenes.stubJourney.serverMachine' },
    { id: 'impl', x: 262, y: 32, w: 136, h: 48, label: 'scenes.stubJourney.realMethod', text: 'return a + b' },
    { id: 'serverStub', x: 262, y: 114, w: 136, h: 48, label: 'scenes.stubJourney.serverStub' },
    { id: 'network', x: 10, y: 190, w: 400, h: 50, kind: 'zone', title: 'scenes.stubJourney.network' },
  ],
  frames: [
    // 0: the call, written like a local one
    {
      tone: { caller: 'accent' },
      arrows: [arrow('caller.b', 'clientStub.t')],
      tokens: [token(CLIENT_GAP, 'add(2, 3)')],
    },
    // 1: the client stub marshals the call into bytes
    {
      tone: { caller: 'muted', clientStub: 'accent' },
      text: { clientStub: 'encodeCall(…)' },
      arrows: [arrow('clientStub.b', [90, 206])],
      tokens: [token(NET_LEFT, CALL_BYTES)],
    },
    // 2: the bytes cross the network; the caller is blocked
    {
      tone: { caller: 'muted', clientStub: 'accent', network: 'accent' },
      text: { clientStub: 'send(request)' },
      arrows: [arrow([162, 220], [258, 220])],
      tokens: [token(NET_RIGHT, CALL_BYTES)],
    },
    // 3: the server stub unmarshals the bytes back into a call
    {
      tone: { caller: 'muted', clientStub: 'accent', serverStub: 'accent' },
      text: { clientStub: 'send(request)', serverStub: 'decodeCall(…)' },
      arrows: [arrow('serverStub.t', 'impl.b')],
      tokens: [token(SERVER_GAP, 'add(2, 3)')],
    },
    // 4: the real method runs
    {
      tone: { caller: 'muted', clientStub: 'accent', impl: 'ok' },
      text: { clientStub: 'send(request)', impl: ['return a + b', '2 + 3 = 5'] },
      arrows: [arrow('impl.b', 'serverStub.t', 'ok')],
      tokens: [token(SERVER_GAP, '5', 'ok')],
    },
    // 5: the server stub marshals the result
    {
      tone: { caller: 'muted', clientStub: 'accent', serverStub: 'accent' },
      text: { clientStub: 'send(request)', serverStub: 'encodeInt(5)' },
      arrows: [arrow('serverStub.b', [330, 206])],
      tokens: [token(NET_RIGHT, '05')],
    },
    // 6: the reply crosses back
    {
      tone: { caller: 'muted', clientStub: 'accent', network: 'accent' },
      text: { clientStub: 'send(request)' },
      arrows: [arrow([258, 220], [162, 220])],
      tokens: [token(NET_LEFT, '05')],
    },
    // 7: the client stub unmarshals and returns; your code only saw the call and the result
    {
      tone: { caller: 'ok', clientStub: 'muted', serverStub: 'muted', impl: 'muted', network: 'muted', serverZone: 'muted' },
      text: { caller: 'sum = 5', clientStub: 'decodeInt(…)' },
      arrows: [arrow('clientStub.t', 'caller.b', 'ok')],
      tokens: [token(CLIENT_GAP, '5', 'ok')],
    },
  ],
}
