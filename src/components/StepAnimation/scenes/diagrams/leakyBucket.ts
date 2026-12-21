import type { DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/leakyBucket.ts.
// viewBox 420 × 210: client → queue (4 slots, leaks 2/s) → 200, or 429 when full; the clock below.

const request = (id: string, at: string, text: string, tone: Tone = 'accent'): DToken => ({ id, at, text, tone })
const clock = (time: string) => ({ x: 210, y: 192, text: `t = ${time} s` })
const queue = (queued: number) => [
  `${'■ '.repeat(queued)}${'□ '.repeat(4 - queued)}`.trim(),
  `queued = ${queued}`,
  '−1 every 0.5 s',
]

export const LEAKY_BUCKET: DiagramSpec = {
  height: 210,
  label: 'scenes.leakyBucket.label',
  boxes: [
    { id: 'client', x: 14, y: 72, w: 84, h: 46, label: 'scenes.words.client' },
    { id: 'queue', x: 126, y: 46, w: 176, h: 98, title: 'scenes.leakyBucket.queue' },
    { id: 'ok', x: 336, y: 30, w: 70, h: 44, text: '200' },
    { id: 'rejected', x: 336, y: 116, w: 70, h: 44, text: '429' },
  ],
  arrows: [{ from: 'client.r', to: 'queue.l', tone: 'muted' }],
  frames: [
    {
      text: { queue: queue(0) },
      tokens: [request('burst', 'client.t', 'GET ×6', 'muted')],
      chips: [clock('0')],
    },
    {
      tone: { queue: 'accent' },
      text: { queue: queue(4) },
      tokens: [request('burst', 'queue.b', 'GET ×4')],
      chips: [clock('0')],
    },
    {
      tone: { queue: 'accent', rejected: 'bad' },
      text: { queue: queue(4) },
      arrows: [{ from: 'queue.r', to: 'rejected.l', tone: 'bad' }],
      tokens: [request('burst', 'queue.b', 'GET ×4'), request('dropped', 'rejected.b', 'GET ×2', 'bad')],
      chips: [clock('0')],
    },
    {
      tone: { queue: 'accent', ok: 'ok' },
      text: { queue: queue(3) },
      arrows: [{ from: 'queue.r', to: 'ok.l', tone: 'ok' }],
      tokens: [request('burst', 'queue.b', 'GET ×3'), request('served', 'ok.t', 'GET', 'ok')],
      chips: [clock('0.5')],
    },
    {
      tone: { ok: 'ok' },
      text: { queue: queue(0) },
      arrows: [{ from: 'queue.r', to: 'ok.l', tone: 'ok' }],
      tokens: [request('served', 'ok.t', 'GET ×4', 'ok')],
      chips: [clock('2.0')],
    },
  ],
}
