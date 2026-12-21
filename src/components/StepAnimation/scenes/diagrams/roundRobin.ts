import type { DiagramSpec } from '../DiagramScene'
import { BOXES, HEIGHT, incoming, route, sent } from './balancing'

// Steps follow the captions in src/content/animations/roundRobin.ts.

export const ROUND_ROBIN: DiagramSpec = {
  height: HEIGHT,
  label: 'scenes.roundRobin.label',
  boxes: BOXES,
  frames: [
    {
      text: { lb: 'next = 0', a: 'active = 0', b: 'active = 0', c: 'active = 0' },
      tokens: [incoming('r1 · 10 s')],
    },
    {
      tone: { a: 'accent' },
      text: { lb: 'next = 1', a: ['active = 1', 'r1'], b: 'active = 0', c: 'active = 0' },
      arrows: [route('a')],
      tokens: [sent('a', 'r1 · 10 s')],
    },
    {
      tone: { a: 'accent', b: 'ok', c: 'ok' },
      text: { lb: 'next = 3', a: ['active = 1', 'r1'], b: ['active = 0', 'r2 ✓'], c: ['active = 1', 'r3'] },
      arrows: [route('b', 'ok'), route('c', 'ok')],
      tokens: [incoming('r4 · 15 ms')],
    },
    {
      tone: { a: 'bad' },
      text: { lb: 'next = 4', a: ['active = 2', 'r1 · r4'], b: ['active = 0', 'r2 ✓'], c: ['active = 1', 'r3'] },
      arrows: [route('a', 'bad')],
      tokens: [sent('a', 'r4 · 15 ms', 'bad')],
    },
    {
      tone: { a: 'bad', b: 'ok', c: 'ok' },
      text: { lb: 'next = 7', a: ['active = 3', 'r1 · r4 · r7'], b: ['active = 0', 'r2 r5 ✓'], c: ['active = 1', 'r3 ✓ · r6'] },
      arrows: [route('a', 'bad')],
      tokens: [sent('a', 'r7 · 15 ms', 'bad')],
    },
  ],
}
