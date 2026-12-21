import type { DiagramSpec } from '../DiagramScene'
import { BOXES, HEIGHT, incoming, route, sent } from './balancing'

// Steps follow the captions in src/content/animations/leastConnections.ts.

export const LEAST_CONNECTIONS: DiagramSpec = {
  height: HEIGHT,
  label: 'scenes.leastConnections.label',
  boxes: BOXES,
  frames: [
    {
      text: { lb: 'A0 B0 C0', a: 'active = 0', b: 'active = 0', c: 'active = 0' },
      tokens: [incoming('r1 · 10 s')],
    },
    {
      tone: { a: 'accent' },
      text: { lb: 'A0 B0 C0', a: ['active = 1', 'r1'], b: 'active = 0', c: 'active = 0' },
      arrows: [route('a')],
      tokens: [sent('a', 'r1 · 10 s')],
    },
    {
      tone: { a: 'accent', b: 'ok' },
      text: { lb: 'A1 B0 C0', a: ['active = 1', 'r1'], b: ['active = 1', 'r2'], c: 'active = 0' },
      arrows: [route('b', 'ok')],
      tokens: [sent('b', 'r2 · 15 ms', 'ok')],
    },
    {
      tone: { a: 'accent', b: 'ok', c: 'ok' },
      text: { lb: 'A1 B1 C0', a: ['active = 1', 'r1'], b: ['active = 1', 'r2 r4 r6'], c: ['active = 1', 'r3 r5 r7'] },
      arrows: [route('b', 'ok'), route('c', 'ok')],
      tokens: [sent('c', 'r7 · 15 ms', 'ok')],
    },
    {
      tone: { lb: 'accent', a: 'muted', b: 'muted', c: 'muted' },
      text: { lb: ['A1 B0 C1', 'O(N)'], a: ['active = 1', 'r1'], b: 'active = 0', c: 'active = 1' },
      arrows: [route('a', 'muted', true), route('b', 'muted', true), route('c', 'muted', true)],
      tokens: [incoming('r8')],
    },
  ],
}
