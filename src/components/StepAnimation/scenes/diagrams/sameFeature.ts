import type { DArrow, DBox, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/sameFeature.ts.
// viewBox 420 × 250: the same chat feature in two lanes, REST on top and RPC (gRPC) below;
// the last step replaces both lanes with the style × format grid.

const REST_Y = 72
const RPC_Y = 188
const LANES = ['restLane', 'restClient', 'restServer', 'rpcLane', 'rpcClient', 'rpcServer']
const GRID = ['gJson', 'gProto', 'gRpc', 'gRest', 'rpcJson', 'rpcProto', 'restJson', 'restProto']

const lane = (prefix: 'rest' | 'rpc', y: number, title: string): DBox[] => [
  { id: `${prefix}Lane`, x: 10, y: y - 58, w: 400, h: 106, kind: 'zone', title },
  { id: `${prefix}Client`, x: 22, y: y - 30, w: 76, h: 60, label: 'scenes.words.client' },
  { id: `${prefix}Server`, x: 322, y: y - 30, w: 76, h: 60, label: 'scenes.sameFeature.server' },
]
const msg = (id: string, y: number, text: string, tone: Tone = 'accent'): DToken => ({ id, at: [210, y], text, tone })
const send = (prefix: 'rest' | 'rpc', tone: Tone = 'accent', dashed = false): DArrow => ({ from: `${prefix}Client.r`, to: `${prefix}Server.l`, tone, dashed })
const back = (prefix: 'rest' | 'rpc', tone: Tone = 'ok', dashed = false): DArrow => ({ from: `${prefix}Server.l`, to: `${prefix}Client.r`, tone, dashed })

export const SAME_FEATURE: DiagramSpec = {
  height: 250,
  label: 'scenes.sameFeature.label',
  boxes: [
    ...lane('rest', REST_Y, 'scenes.sameFeature.restLane'),
    ...lane('rpc', RPC_Y, 'scenes.sameFeature.rpcLane'),
    { id: 'gJson', x: 150, y: 14, w: 125, h: 34, kind: 'cell', text: 'JSON' },
    { id: 'gProto', x: 285, y: 14, w: 125, h: 34, kind: 'cell', text: 'Protobuf' },
    { id: 'gRpc', x: 10, y: 58, w: 130, h: 84, kind: 'cell', text: 'RPC' },
    { id: 'gRest', x: 10, y: 152, w: 130, h: 84, kind: 'cell', text: 'REST' },
    { id: 'rpcJson', x: 150, y: 58, w: 125, h: 84, kind: 'cell', text: ['JSON-RPC', 'Connect (JSON)'] },
    { id: 'rpcProto', x: 285, y: 58, w: 125, h: 84, kind: 'cell', text: 'gRPC' },
    { id: 'restJson', x: 150, y: 152, w: 125, h: 84, kind: 'cell', label: 'scenes.sameFeature.usual', text: 'application/json' },
    { id: 'restProto', x: 285, y: 152, w: 125, h: 84, kind: 'cell', label: 'scenes.sameFeature.rare', text: 'x-protobuf' },
  ],
  frames: [
    // 0: one feature: send a message to chat "demo", then receive live updates
    {
      hide: GRID,
      tone: { restLane: 'accent', rpcLane: 'accent' },
    },
    // 1: REST: create a message resource under the chat's URL
    {
      hide: GRID,
      tone: { restClient: 'accent', restServer: 'accent' },
      arrows: [send('rest')],
      tokens: [msg('rest', REST_Y - 16, 'POST /chats/demo/messages')],
    },
    // 2: REST answers with an HTTP status: 201 Created and the new resource's URL
    {
      hide: GRID,
      tone: { restClient: 'ok', restServer: 'ok' },
      arrows: [back('rest')],
      tokens: [msg('rest', REST_Y - 16, '201 · Location: …/m1', 'ok')],
    },
    // 3: RPC: call a named function with a command; the answer carries a gRPC status
    {
      hide: GRID,
      tone: { rpcClient: 'ok', rpcServer: 'ok', restClient: 'muted', restServer: 'muted' },
      arrows: [send('rpc'), back('rpc', 'ok', true)],
      tokens: [msg('rpc', RPC_Y - 16, 'PerformAction(send_message)'), msg('rpcStatus', RPC_Y + 18, 'grpc-status: 0', 'ok')],
    },
    // 4: live updates: REST adds SSE next to the API; gRPC streams in the protocol itself
    {
      hide: GRID,
      tone: { restServer: 'accent', rpcServer: 'accent' },
      arrows: [back('rest', 'accent', true), back('rpc', 'accent', true)],
      tokens: [
        msg('rest', REST_Y - 16, 'GET /chats/demo/events', 'muted'),
        msg('restEvent', REST_Y + 18, 'data: {"text":"hi"}'),
        msg('rpc', RPC_Y - 16, 'StreamTimeline(demo)', 'muted'),
        msg('rpcStatus', RPC_Y + 18, 'TimelineEvent × N'),
      ],
    },
    // 5: the style and the format are separate choices
    {
      hide: LANES,
      tone: { rpcProto: 'ok', restJson: 'ok', rpcJson: 'accent', restProto: 'muted' },
    },
  ],
}
