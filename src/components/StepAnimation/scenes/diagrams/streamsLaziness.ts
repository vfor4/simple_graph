import type { DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/streamsLaziness.ts.
// viewBox 420 × 246: the source elements on the left, three stages, the printed output below them.

const SLOT_X = 58
const slot = (index: number) => [SLOT_X, 56 + index * 42] as const

const waiting = (ids: string[], tone: Tone = 'neutral'): DToken[] =>
  ids.map((id) => ({ id, at: slot(['a', 'bb', 'ccc', 'dddd'].indexOf(id)), text: `"${id}"`, tone }))

export const STREAMS_LAZINESS: DiagramSpec = {
  height: 246,
  label: 'scenes.streamsLaziness.label',
  boxes: [
    { id: 'source', x: 12, y: 12, w: 92, h: 196, kind: 'zone', title: 'scenes.streamsLaziness.elements' },
    { id: 'filter', x: 128, y: 40, w: 80, h: 52, text: 'filter' },
    { id: 'map', x: 228, y: 40, w: 80, h: 52, text: 'map' },
    { id: 'findFirst', x: 328, y: 40, w: 80, h: 52, text: 'findFirst' },
    { id: 'log', x: 128, y: 126, w: 280, h: 82, kind: 'zone', title: 'scenes.streamsLaziness.output', align: 'start' },
  ],
  arrows: [
    { from: [106, 66], to: 'filter.l', tone: 'muted' },
    { from: 'filter.r', to: 'map.l', tone: 'muted' },
  ],
  frames: [
    {
      hide: ['findFirst'],
      tone: { filter: 'muted', map: 'muted' },
      text: { log: '// nothing printed' },
      tokens: waiting(['a', 'bb', 'ccc', 'dddd']),
      chips: [{ x: 210, y: 230, text: '.filter(…).map(…);', tone: 'muted' }],
    },
    {
      tone: { filter: 'accent' },
      text: { log: ['filter a'] },
      arrows: [{ from: 'map.r', to: 'findFirst.l', tone: 'muted' }],
      tokens: [{ id: 'a', at: 'filter.b', text: '"a"', tone: 'bad' }, ...waiting(['bb', 'ccc', 'dddd'])],
      chips: [{ x: 210, y: 230, text: '"a".length() > 1 → false', tone: 'bad' }],
    },
    {
      tone: { filter: 'ok' },
      text: { log: ['filter a', 'filter bb'] },
      arrows: [{ from: 'map.r', to: 'findFirst.l', tone: 'muted' }],
      tokens: [{ id: 'bb', at: 'filter.b', text: '"bb"', tone: 'ok' }, ...waiting(['ccc', 'dddd'])],
      chips: [{ x: 210, y: 230, text: '"bb".length() > 1 → true', tone: 'ok' }],
    },
    {
      tone: { map: 'accent' },
      text: { log: ['filter a', 'filter bb', 'map bb'] },
      arrows: [{ from: 'map.r', to: 'findFirst.l', tone: 'muted' }],
      tokens: [{ id: 'bb', at: 'map.b', text: '"BB"' }, ...waiting(['ccc', 'dddd'])],
      chips: [{ x: 210, y: 230, text: '"bb".toUpperCase() → "BB"', tone: 'accent' }],
    },
    {
      tone: { findFirst: 'ok', source: 'muted' },
      text: { log: ['filter a', 'filter bb', 'map bb'] },
      arrows: [{ from: 'map.r', to: 'findFirst.l', tone: 'muted' }],
      tokens: [{ id: 'bb', at: 'findFirst.b', text: '"BB"', tone: 'ok' }, ...waiting(['ccc', 'dddd'], 'muted')],
      chips: [{ x: 210, y: 230, text: 'Optional[BB]', tone: 'ok' }],
    },
  ],
}
