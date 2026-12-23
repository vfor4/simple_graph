import type { DArrow, DiagramSpec } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/varint.ts.
// viewBox 420 × 296: the value on top, its two 7-bit groups (high left, low right, as binary is
// written), the two bytes on the wire (low group first, so the arrows cross), and the field on the wire.

const arrow = (from: string, to: string, tone: Tone = 'accent'): DArrow => ({ from, to, tone })
// SVG text collapses repeated spaces, so the columns below use non-breaking ones.
const NB = '\u00a0'
const BYTE1 = ['1001 0110', '0x96']
const BYTE2 = ['0000 0001', '0x01']

export const VARINT: DiagramSpec = {
  height: 296,
  label: 'scenes.varint.label',
  boxes: [
    { id: 'value', x: 14, y: 12, w: 392, h: 52, title: 'scenes.varint.value' },
    { id: 'high', x: 96, y: 82, w: 110, h: 52, kind: 'cell', title: 'scenes.varint.high', text: '000 0001' },
    { id: 'low', x: 214, y: 82, w: 110, h: 52, kind: 'cell', title: 'scenes.varint.low', text: '001 0110' },
    { id: 'byte1', x: 96, y: 170, w: 110, h: 56, kind: 'cell', title: 'scenes.varint.byte1', text: BYTE1 },
    { id: 'byte2', x: 214, y: 170, w: 110, h: 56, kind: 'cell', title: 'scenes.varint.byte2', text: BYTE2 },
    { id: 'wire', x: 14, y: 240, w: 392, h: 50, title: 'scenes.varint.wire', align: 'start' },
  ],
  frames: [
    // 0: 150 needs 8 bits, a varint byte carries 7
    {
      hide: ['high', 'low', 'byte1', 'byte2', 'wire'],
      tone: { value: 'accent' },
      text: { value: '150 = 1001 0110' },
    },
    // 1: 150 >= 0x80, so split into 7-bit groups from the low end
    {
      hide: ['byte1', 'byte2', 'wire'],
      tone: { high: 'accent', low: 'accent' },
      text: { value: '150 = 1 | 001 0110' },
    },
    // 2: the low group goes first, with the top bit set: more bytes follow
    {
      hide: ['byte2', 'wire'],
      tone: { low: 'accent', byte1: 'accent' },
      text: { value: '(150 & 0x7F) | 0x80 = 0x96' },
      arrows: [arrow('low.b', 'byte1.t')],
    },
    // 3: shift the written bits away
    {
      hide: ['byte2', 'wire'],
      tone: { low: 'muted', high: 'accent', byte1: 'ok' },
      text: { value: '150 >>> 7 = 1' },
    },
    // 4: what is left fits in 7 bits: last byte, top bit 0
    {
      tone: { low: 'muted', high: 'accent', byte1: 'ok', byte2: 'accent' },
      text: { value: '1 < 0x80 → last byte', wire: '96 01' },
      arrows: [arrow('high.b', 'byte2.t')],
    },
    // 5: reading it back: strip the top bits, put the groups back in place
    {
      tone: { low: 'ok', high: 'ok', byte1: 'ok', byte2: 'ok', value: 'ok' },
      text: { value: '22 + (1 << 7) = 150', wire: '96 01' },
      arrows: [arrow('byte1.t', 'low.b', 'ok'), arrow('byte2.t', 'high.b', 'ok')],
    },
    // 6: the whole field on the wire, next to the same field in JSON
    {
      tone: { wire: 'ok', byte1: 'ok', byte2: 'ok', high: 'muted', low: 'muted' },
      text: { value: `message Item { int32 id = 1; }${NB}${NB}id = 150`, wire: [`protobuf${NB.repeat(2)}08 96 01${NB.repeat(5)}3 B`, `JSON${NB.repeat(6)}{"id":150}${NB.repeat(2)}10 B`] },
    },
  ],
}
