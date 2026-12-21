import type { DBox, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/slidingWindow.ts.
// viewBox 420 × 220: a time axis from 0 s (x = 40) to 2 s (x = 380), 170 px per second,
// two fixed windows of 1 s, bursts of 5 at t = 0.9 and 1.1, and the sliding "last 1 s" band.
// Limit: 5 requests per second.

const x = (seconds: number) => 40 + seconds * 170
const burst = (id: string, at: number, text: string, tone: Tone): DToken => ({ id, at: [x(at), 84], text, tone })
// The band covering the last second before `now`, clipped at 0 s.
const band = (id: string, now: number): DBox => {
  const from = Math.max(0, now - 1)
  return { id, kind: 'cell', x: x(from), y: 128, w: x(now) - x(from), h: 26, label: 'scenes.slidingWindow.lastSecond' }
}
const BANDS = ['band09', 'band11', 'band15']
const only = (...shown: string[]) => BANDS.filter((id) => !shown.includes(id))
const note = (text: string, tone: Tone = 'neutral') => ({ x: 210, y: 176, text, tone })
const axis = [
  { x: x(0), y: 204, text: '0 s', tone: 'muted' as Tone },
  { x: x(1), y: 204, text: '1 s', tone: 'muted' as Tone },
  { x: x(2), y: 204, text: '2 s', tone: 'muted' as Tone },
]

export const SLIDING_WINDOW: DiagramSpec = {
  height: 220,
  label: 'scenes.slidingWindow.label',
  boxes: [
    { id: 'first', kind: 'zone', x: x(0), y: 30, w: 170, h: 88, title: 'scenes.slidingWindow.firstWindow' },
    { id: 'second', kind: 'zone', x: x(1), y: 30, w: 170, h: 88, title: 'scenes.slidingWindow.secondWindow' },
    band('band09', 0.9),
    band('band11', 1.1),
    band('band15', 1.5),
  ],
  frames: [
    // Fixed window: the first burst fills window 0–1 s.
    {
      hide: only(),
      tone: { first: 'ok' },
      tokens: [burst('a', 0.9, '5 ✓', 'ok')],
      chips: [note('count(0–1 s) = 5 ≤ 5', 'ok'), ...axis],
    },
    // Fixed window: the second burst starts a new count and passes too.
    {
      hide: only(),
      tone: { first: 'ok', second: 'bad' },
      tokens: [burst('a', 0.9, '5 ✓', 'ok'), burst('b', 1.1, '5 ✓', 'bad')],
      chips: [note('count(1–2 s) = 5 ≤ 5 · 10 / 0.2 s', 'bad'), ...axis],
    },
    // Sliding window counter: same first burst.
    {
      hide: only('band09'),
      tone: { band09: 'accent' },
      tokens: [burst('a', 0.9, '5 ✓', 'ok')],
      chips: [note('estimate = 0 + 4 → 4 + 1 ≤ 5', 'ok'), ...axis],
    },
    // A new window: previous = 5, overlap 0.9.
    {
      hide: only('band11'),
      tone: { band11: 'accent' },
      tokens: [burst('a', 0.9, '5 ✓', 'muted'), burst('b', 1.1, '5 ?', 'accent')],
      chips: [note('estimate = 5 × 0.9 + 0 = 4.5'), ...axis],
    },
    // The second burst is rejected.
    {
      hide: only('band11'),
      tone: { band11: 'bad' },
      tokens: [burst('a', 0.9, '5 ✓', 'muted'), burst('b', 1.1, '5 ✗', 'bad')],
      chips: [note('4.5 + 1 = 5.5 > 5 → 429', 'bad'), ...axis],
    },
    // Half a second later, room for two.
    {
      hide: only('band15'),
      tone: { band15: 'ok' },
      tokens: [burst('a', 0.9, '5 ✓', 'muted'), burst('b', 1.1, '5 ✗', 'muted'), burst('c', 1.5, '2 ✓ 1 ✗', 'ok')],
      chips: [note('5 × 0.5 = 2.5 ✓  3.5 ✓  4.5 + 1 > 5 ✗'), ...axis],
    },
  ],
}
