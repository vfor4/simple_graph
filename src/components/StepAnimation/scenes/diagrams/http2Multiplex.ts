import type { DChip, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/http2Multiplex.ts.
// viewBox 420 × 240: three requests on the client, one TCP connection, the server.
// Steps 0–1 are HTTP/1.1 (one request at a time), steps 2–4 HTTP/2 (streams 1, 3, 5 interleaved).
// Simplified: request /a is the slow one in both halves.

const ROW = { a: 64, b: 112, c: 160 } as const
type Req = keyof typeof ROW
const frame = (id: string, row: Req, x: number, text: string, tone: Tone = 'accent'): DToken => ({ id, at: [x, ROW[row]], text, tone })
const version = (text: string): DChip => ({ x: 210, y: 222, text, tone: 'muted' })

export const HTTP2_MULTIPLEX: DiagramSpec = {
  height: 240,
  label: 'scenes.http2Multiplex.label',
  boxes: [
    { id: 'client', x: 10, y: 14, w: 104, h: 180, kind: 'zone', title: 'scenes.words.client' },
    { id: 'a', x: 20, y: 44, w: 84, h: 40, kind: 'cell', text: 'GET /a' },
    { id: 'b', x: 20, y: 92, w: 84, h: 40, kind: 'cell', text: 'GET /b' },
    { id: 'c', x: 20, y: 140, w: 84, h: 40, kind: 'cell', text: 'GET /c' },
    { id: 'conn', x: 124, y: 14, w: 172, h: 180, kind: 'zone', title: 'scenes.http2Multiplex.connection' },
    { id: 'server', x: 306, y: 14, w: 104, h: 180, title: 'scenes.http2Multiplex.server' },
  ],
  frames: [
    // 0: HTTP/1.1: /a goes out; /b and /c have to wait for its whole response
    {
      tone: { a: 'accent', b: 'muted', c: 'muted' },
      tokens: [frame('ra', 'a', 210, 'GET /a')],
      chips: [version('HTTP/1.1')],
    },
    // 1: /a is slow: its response is still coming, /b and /c are still waiting
    {
      tone: { a: 'accent', b: 'bad', c: 'bad', server: 'accent' },
      text: { server: '/a' },
      label: { server: 'scenes.http2Multiplex.working' },
      tokens: [frame('ra', 'a', 252, 'GET /a', 'muted')],
      chips: [version('HTTP/1.1')],
    },
    // 2: HTTP/2: all three go out at once as HEADERS frames on streams 1, 3, 5
    {
      tone: { a: 'accent', b: 'accent', c: 'accent' },
      tokens: [frame('ha', 'a', 210, 'HEADERS 1'), frame('hb', 'b', 210, 'HEADERS 3'), frame('hc', 'c', 210, 'HEADERS 5')],
      chips: [version('HTTP/2')],
    },
    // 3: responses come back as DATA frames in any order: 3 and 5 finish while 1 is still working
    {
      tone: { a: 'accent', b: 'ok', c: 'ok', server: 'accent' },
      text: { server: '/a' },
      label: { server: 'scenes.http2Multiplex.working' },
      tokens: [frame('db', 'b', 170, 'DATA 3', 'ok'), frame('dc', 'c', 170, 'DATA 5', 'ok')],
      chips: [version('HTTP/2')],
    },
    // 4: stream 1 ends too; the connection stays open for the next streams
    {
      tone: { a: 'ok', b: 'ok', c: 'ok', conn: 'ok' },
      tokens: [frame('da', 'a', 170, 'DATA 1', 'ok')],
      chips: [version('HTTP/2')],
    },
  ],
}
