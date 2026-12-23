import type { DArrow, DBox, DChip, DiagramSpec, DFrame, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Shared layout of the four gRPC call kinds (unary, server streaming, client streaming,
// bidirectional). Steps follow the captions in src/content/animations/callKinds.ts.
// viewBox 420 × 240: client and server, one HTTP/2 stream between them; client → server
// messages travel on the upper row, server → client messages on the lower row.

const UP = 76
const DOWN = 140
/** Message slots along a row, from the client side to the server side. */
export const SLOT = [170, 220, 270] as const

const BOXES: DBox[] = [
  { id: 'client', x: 10, y: 30, w: 124, h: 156, title: 'scenes.words.client' },
  { id: 'stream', x: 140, y: 14, w: 160, h: 188, kind: 'zone', title: 'scenes.callKinds.stream' },
  { id: 'server', x: 306, y: 30, w: 104, h: 156, title: 'scenes.callKinds.server' },
]
const ARROWS: DArrow[] = [
  { from: [146, UP], to: [294, UP], tone: 'muted' },
  { from: [294, DOWN], to: [146, DOWN], tone: 'muted' },
]

/** A client → server message. */
export const up = (id: string, slot: number, text: string, tone: Tone = 'accent'): DToken => ({ id, at: [SLOT[slot], UP], text, tone })
/** A server → client message. */
export const down = (id: string, slot: number, text: string, tone: Tone = 'accent'): DToken => ({ id, at: [SLOT[slot], DOWN], text, tone })
/** The client has nothing more to send (HTTP/2 END_STREAM on its side). */
export const halfClose: DChip = { x: 220, y: UP + 28, text: 'END_STREAM', tone: 'muted' }
/** The server's trailers end the call. */
export const status = (tone: Tone = 'ok'): DChip => ({ x: 210, y: 222, text: 'grpc-status: 0 (OK)', tone })

export const callKind = (label: string, frames: DFrame[]): DiagramSpec => ({ height: 240, label, boxes: BOXES, arrows: ARROWS, frames })

// Unary: rpc Send(SendRequest) returns (SendReply)
export const UNARY_CALL = callKind('scenes.callKinds.unaryLabel', [
  { tone: { client: 'accent' }, text: { client: 'stub.send(req)' }, tokens: [up('req', 1, 'req')], chips: [halfClose] },
  { tone: { client: 'muted', server: 'accent' }, text: { client: 'stub.send(req)', server: 'send(req, obs)' }, tokens: [up('req', 2, 'req', 'muted')] },
  { tone: { client: 'muted', server: 'accent' }, text: { client: 'stub.send(req)', server: 'onNext(resp)' }, tokens: [down('resp', 1, 'resp')] },
  { tone: { client: 'ok', server: 'ok' }, text: { client: 'reply = resp', server: 'onCompleted()' }, tokens: [down('resp', 0, 'resp', 'ok')], chips: [status()] },
])

// Server streaming: rpc StreamTimeline(TimelineRequest) returns (stream TimelineEvent)
export const SERVER_STREAM = callKind('scenes.callKinds.serverStreamLabel', [
  { tone: { client: 'accent' }, text: { client: ['streamTimeline', '(request)'] }, tokens: [up('req', 1, 'req')], chips: [halfClose] },
  { tone: { server: 'accent' }, text: { client: 'hasNext()', server: 'onNext(snap)' }, tokens: [down('e0', 2, 'snap')] },
  { tone: { server: 'accent', client: 'accent' }, text: { client: 'next() → snap', server: 'onNext(ev)' }, tokens: [down('e0', 1, 'snap', 'muted'), down('e1', 2, 'ev1')] },
  { tone: { server: 'accent', client: 'accent' }, text: { client: 'next() → ev1', server: 'onNext(ev)' }, tokens: [down('e0', 0, 'snap', 'muted'), down('e1', 1, 'ev1', 'muted'), down('e2', 2, 'ev2')] },
  { tone: { client: 'ok', server: 'ok' }, text: { client: 'hasNext() → false', server: 'onCompleted()' }, chips: [status()] },
])

// Client streaming: rpc Upload(stream Chunk) returns (UploadSummary)
export const CLIENT_STREAM = callKind('scenes.callKinds.clientStreamLabel', [
  { tone: { client: 'accent', server: 'accent' }, text: { client: 'stub.upload(obs)', server: ['return new', 'Observer()'] } },
  { tone: { client: 'accent', server: 'accent' }, text: { client: 'onNext(c1)', server: ['onNext(c1)', 'bytes = 1 KB'] }, tokens: [up('c1', 0, 'c1')] },
  { tone: { client: 'accent', server: 'accent' }, text: { client: 'onNext(c2, c3)', server: ['onNext × 3', 'bytes = 3 KB'] }, tokens: [up('c1', 2, 'c1', 'muted'), up('c2', 1, 'c2', 'muted'), up('c3', 0, 'c3')] },
  { tone: { client: 'accent', server: 'accent' }, text: { client: 'onCompleted()', server: ['onCompleted()', 'bytes = 3 KB'] }, chips: [halfClose] },
  { tone: { client: 'ok', server: 'ok' }, text: { client: 'summaryObs.onNext', server: 'onNext(sum)' }, tokens: [down('sum', 1, 'sum', 'ok')], chips: [halfClose, status()] },
])

// Bidirectional: rpc Chat(stream ChatMessage) returns (stream ChatMessage)
export const BIDI_STREAM = callKind('scenes.callKinds.bidiLabel', [
  { tone: { client: 'accent' }, text: { client: 'onNext(hi)' }, tokens: [up('m1', 1, 'hi')] },
  { tone: { server: 'accent' }, text: { client: 'onNext(hi)', server: 'onNext(got)' }, tokens: [up('m1', 2, 'hi', 'muted'), down('r1', 1, 'got')] },
  { tone: { client: 'accent', server: 'accent' }, text: { client: 'onNext(bye)', server: 'onNext(join)' }, tokens: [up('m1', 2, 'hi', 'muted'), down('r1', 0, 'got', 'muted'), up('m2', 1, 'bye'), down('r2', 1, 'join')] },
  { tone: { client: 'ok', server: 'ok' }, text: { client: 'onCompleted()', server: 'onCompleted()' }, chips: [halfClose, status()] },
])
