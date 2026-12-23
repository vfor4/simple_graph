import type { DChip, DiagramSpec } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/encodeHello.ts.
// viewBox 420 × 250: the schema and the object on top, then the same object as JSON bytes and
// as protobuf bytes. Byte values are exact (UTF-8 for JSON, the protobuf wire format below).
// The schema's indent uses \u00a0: SVG text collapses normal repeated spaces.

const JSON_TEXT = ['{"text":"hi"}', '7b 22 74 65 78 74 22 3a 22 68 69 22 7d']
const size = (y: number, text: string, tone: Tone = 'neutral'): DChip => ({ x: 398, y, text, tone, anchor: 'end' })
const JSON_SIZE = size(136, '13 B')

export const ENCODE_HELLO: DiagramSpec = {
  height: 250,
  label: 'scenes.encodeHello.label',
  boxes: [
    { id: 'schema', x: 14, y: 14, w: 196, h: 66, title: 'scenes.encodeHello.schema', align: 'start', text: ['message Hello {', '\u00a0\u00a0string text = 1;', '}'] },
    { id: 'object', x: 226, y: 14, w: 180, h: 66, title: 'scenes.encodeHello.object', text: 'Hello { text: "hi" }' },
    { id: 'json', x: 14, y: 96, w: 392, h: 66, title: 'scenes.encodeHello.json', align: 'start', text: JSON_TEXT },
    { id: 'proto', x: 14, y: 178, w: 392, h: 66, title: 'scenes.encodeHello.proto', align: 'start' },
  ],
  frames: [
    // 0: one object, one schema both sides share
    {
      hide: ['json', 'proto'],
      tone: { object: 'accent', schema: 'accent' },
    },
    // 1: JSON writes the characters, field name included
    {
      hide: ['proto'],
      tone: { json: 'accent' },
      chips: [JSON_SIZE],
    },
    // 2: protobuf starts with the tag: field number 1, wire type 2
    {
      tone: { proto: 'accent', schema: 'accent' },
      text: { proto: ['0a', '0a = (1 << 3) | 2'] },
      chips: [JSON_SIZE],
    },
    // 3: then the length of the value
    {
      tone: { proto: 'accent' },
      text: { proto: ['0a 02', '02 = length 2'] },
      chips: [JSON_SIZE],
    },
    // 4: then the value itself: "hi" in UTF-8
    {
      tone: { proto: 'accent' },
      text: { proto: ['0a 02 68 69', '68 69 = "hi"'] },
      chips: [JSON_SIZE, size(218, '4 B', 'ok')],
    },
    // 5: the receiver needs the schema to know that field 1 is "text"
    {
      tone: { proto: 'ok', schema: 'ok', object: 'ok', json: 'muted' },
      text: { proto: ['0a 02 68 69', 'field 1 → text'] },
      chips: [size(136, '13 B', 'muted'), size(218, '4 B', 'ok')],
    },
  ],
}
