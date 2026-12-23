import type { DArrow, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/lostResponse.ts.
// viewBox 420 × 240: the client on the left, the network in the middle (requests on the upper
// row, responses on the lower one), and the server with its action log and the chat on the right.
// The last step is a "what if": the same story with a new id on the retry.

const UP = 82
const DOWN = 128
const request = (x: number, text = 'a1 · hello', tone: Tone = 'accent'): DToken => ({ id: 'request', at: [x, UP], text, tone })
const response = (x: number, text: string, tone: Tone): DToken => ({ id: 'response', at: [x, DOWN], text, tone })
const toServer = (tone: Tone = 'accent'): DArrow => ({ from: [156, UP], to: [276, UP], tone })
const toClient = (tone: Tone = 'ok', dashed = false): DArrow => ({ from: [276, DOWN], to: [156, DOWN], tone, dashed })

export const LOST_RESPONSE: DiagramSpec = {
  height: 240,
  label: 'scenes.lostResponse.label',
  boxes: [
    { id: 'client', x: 10, y: 40, w: 136, h: 120, title: 'scenes.words.client' },
    { id: 'net', x: 152, y: 40, w: 128, h: 120, kind: 'zone', title: 'scenes.lostResponse.network' },
    { id: 'server', x: 286, y: 40, w: 124, h: 56, title: 'scenes.lostResponse.server' },
    { id: 'log', x: 286, y: 104, w: 124, h: 56, title: 'scenes.lostResponse.log' },
    { id: 'chat', x: 286, y: 168, w: 124, h: 62, title: 'scenes.lostResponse.chat' },
  ],
  frames: [
    // 0: the client makes up an id once and sends it with the request
    {
      tone: { client: 'accent' },
      text: { client: ['actionId = a1', 'attempt = 1'] },
      arrows: [toServer()],
      tokens: [request(200)],
    },
    // 1: the server has not seen a1: it runs the action
    {
      tone: { server: 'accent', chat: 'ok' },
      text: { client: ['actionId = a1', 'attempt = 1'], server: 'addMessage()', chat: 'hello' },
      tokens: [request(238, 'a1 · hello', 'muted')],
    },
    // 2: it records a1 with the response, sends the response, and the response is lost
    {
      tone: { log: 'accent', net: 'bad', chat: 'ok' },
      text: { client: ['actionId = a1', 'attempt = 1'], log: 'a1 → OK', chat: 'hello' },
      arrows: [toClient('bad', true)],
      tokens: [response(216, 'OK ✕', 'bad')],
    },
    // 3: the client's deadline passes: did it run? It cannot know
    {
      tone: { client: 'bad', chat: 'ok' },
      text: { client: 'DEADLINE_EXCEEDED', log: 'a1 → OK', chat: 'hello' },
      chips: [{ x: 216, y: 105, text: '?', tone: 'bad' }],
    },
    // 4: retry: the same request, the same id
    {
      tone: { client: 'accent', chat: 'ok' },
      text: { client: ['actionId = a1', 'attempt = 2'], log: 'a1 → OK', chat: 'hello' },
      arrows: [toServer()],
      tokens: [request(200)],
    },
    // 5: the server finds a1 in the log: it does not run it again, it returns the stored response
    {
      tone: { log: 'ok', server: 'ok', chat: 'ok' },
      text: { client: ['actionId = a1', 'attempt = 2'], server: 'log.get(a1)', log: 'a1 → OK', chat: 'hello' },
      arrows: [toClient()],
      tokens: [request(238, 'a1 · hello', 'muted'), response(216, 'OK', 'ok')],
    },
    // 6: the client gets the answer; "hello" is in the chat once
    {
      tone: { client: 'ok', chat: 'ok' },
      text: { client: ['actionId = a1', 'reply = OK'], log: 'a1 → OK', chat: 'hello' },
      tokens: [response(170, 'OK', 'ok')],
    },
    // 7: what if the retry had used a new id: the server runs it again
    {
      tone: { client: 'bad', log: 'bad', chat: 'bad' },
      text: { client: ['actionId = a2', 'attempt = 2'], log: ['a1 → OK', 'a2 → OK'], chat: ['hello', 'hello'] },
      tokens: [request(238, 'a2 · hello', 'bad')],
    },
  ],
}
