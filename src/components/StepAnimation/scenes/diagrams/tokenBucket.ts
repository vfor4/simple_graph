import type { DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/tokenBucket.ts.
// viewBox 420 × 210: client → bucket (capacity 5, refill 1/s) → 200 or 429; the clock below.

const request = (at: string, text: string, tone: Tone = 'accent'): DToken => ({ id: 'request', at, text, tone })
const clock = (time: string) => ({ x: 210, y: 192, text: `t = ${time} s` })

export const TOKEN_BUCKET: DiagramSpec = {
  height: 210,
  label: 'scenes.tokenBucket.label',
  boxes: [
    { id: 'client', x: 14, y: 72, w: 84, h: 46, label: 'scenes.words.client' },
    { id: 'bucket', x: 126, y: 50, w: 176, h: 90, title: 'scenes.tokenBucket.bucket' },
    { id: 'ok', x: 336, y: 30, w: 70, h: 44, text: '200' },
    { id: 'rejected', x: 336, y: 116, w: 70, h: 44, text: '429' },
  ],
  arrows: [{ from: 'client.r', to: 'bucket.l', tone: 'muted' }],
  frames: [
    {
      tone: { bucket: 'accent' },
      text: { bucket: ['●●●●●', 'tokens = 5'] },
      tokens: [request('client.t', 'GET', 'muted')],
      chips: [clock('0')],
    },
    {
      tone: { ok: 'ok' },
      text: { bucket: ['●●●●○', 'tokens = 5 − 1 = 4'] },
      arrows: [{ from: 'bucket.r', to: 'ok.l', tone: 'ok' }],
      tokens: [request('ok.t', 'GET', 'ok')],
      chips: [clock('0')],
    },
    {
      tone: { ok: 'ok', bucket: 'muted' },
      text: { bucket: ['○○○○○', 'tokens = 4 − 4 = 0'] },
      arrows: [{ from: 'bucket.r', to: 'ok.l', tone: 'ok' }],
      tokens: [request('ok.t', 'GET ×4', 'ok')],
      chips: [clock('0')],
    },
    {
      tone: { bucket: 'bad', rejected: 'bad' },
      text: { bucket: ['○○○○○', 'tokens = 0.5 < 1'] },
      arrows: [{ from: 'bucket.r', to: 'rejected.l', tone: 'bad' }],
      tokens: [request('rejected.b', 'GET', 'bad')],
      chips: [clock('0.5')],
    },
    {
      tone: { bucket: 'accent', ok: 'ok' },
      text: { bucket: ['0.5 + 0.5 s × 1/s = 1', 'tokens = 1 − 1 = 0'] },
      arrows: [{ from: 'bucket.r', to: 'ok.l', tone: 'ok' }],
      tokens: [request('ok.t', 'GET', 'ok')],
      chips: [clock('1.0')],
    },
  ],
}
