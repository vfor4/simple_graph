import type { DArrow, DiagramSpec, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/tcpDelivery.ts.
// viewBox 420 × 250: sender (app above its TCP) on the left, receiver on the right, the network
// between them with one row per segment. Simplified: segments are numbered 1, 2, 3 here;
// real TCP numbers bytes, and an ACK names the next byte it expects.

const ROW = { s1: 108, s2: 146, s3: 184 } as const
const LEFT = 178
const RIGHT = 242
const seg = (id: keyof typeof ROW, x: number, tone: Tone = 'accent', text = `#${id.slice(1)}`): DToken => ({ id, at: [x, ROW[id]], text, tone })
const ack = (text: string, tone: Tone = 'ok'): DToken => ({ id: 'ack', at: [210, 226], text, tone })
const wire = (row: keyof typeof ROW, tone: Tone = 'muted'): DArrow => ({ from: [150, ROW[row]], to: [270, ROW[row]], tone, dashed: true })

export const TCP_DELIVERY: DiagramSpec = {
  height: 250,
  label: 'scenes.tcpDelivery.label',
  boxes: [
    { id: 'senderApp', x: 10, y: 14, w: 128, h: 48, label: 'scenes.tcpDelivery.senderApp', text: 'write(request)' },
    { id: 'senderTcp', x: 10, y: 74, w: 128, h: 132, title: 'scenes.tcpDelivery.senderTcp' },
    { id: 'net', x: 146, y: 74, w: 128, h: 132, kind: 'zone', title: 'scenes.tcpDelivery.network' },
    { id: 'receiverApp', x: 282, y: 14, w: 128, h: 48, label: 'scenes.tcpDelivery.receiverApp' },
    { id: 'receiverTcp', x: 282, y: 74, w: 128, h: 132, title: 'scenes.tcpDelivery.receiverTcp' },
  ],
  frames: [
    // 0: the app writes bytes; TCP cuts them into numbered segments
    {
      tone: { senderApp: 'accent', senderTcp: 'accent' },
      text: { senderTcp: '1 2 3' },
      label: { senderTcp: 'scenes.tcpDelivery.keepsCopy' },
      tokens: [seg('s1', LEFT), seg('s2', LEFT), seg('s3', LEFT)],
    },
    // 1: segment 2 is lost on the way; 1 and 3 arrive
    {
      tone: { senderTcp: 'accent', receiverTcp: 'accent' },
      text: { senderTcp: '1 2 3', receiverTcp: '1 · 3' },
      label: { senderTcp: 'scenes.tcpDelivery.keepsCopy', receiverTcp: 'scenes.tcpDelivery.gap' },
      arrows: [wire('s1'), wire('s2', 'bad'), wire('s3')],
      tokens: [seg('s1', RIGHT), seg('s2', 210, 'bad', '#2 ✕'), seg('s3', RIGHT)],
    },
    // 2: the receiver can only acknowledge what it has in order: "next, I need 2"
    {
      tone: { senderTcp: 'accent', receiverTcp: 'accent', receiverApp: 'accent' },
      text: { senderTcp: '1 2 3', receiverTcp: '1 · 3', receiverApp: 'read() → 1' },
      label: { senderTcp: 'scenes.tcpDelivery.keepsCopy', receiverTcp: 'scenes.tcpDelivery.gap' },
      tokens: [seg('s1', RIGHT, 'muted'), seg('s3', RIGHT, 'muted'), ack('ACK 2')],
    },
    // 3: the sender retransmits segment 2 from its copy
    {
      tone: { senderTcp: 'accent', receiverTcp: 'accent' },
      text: { senderTcp: '2', receiverTcp: '1 · 3', receiverApp: 'read() → 1' },
      label: { senderTcp: 'scenes.tcpDelivery.resend', receiverTcp: 'scenes.tcpDelivery.gap' },
      arrows: [wire('s2', 'accent')],
      tokens: [seg('s1', RIGHT, 'muted'), seg('s2', RIGHT), seg('s3', RIGHT, 'muted')],
    },
    // 4: complete and in order: the app reads the rest; ACK 4 lets the sender drop its copies
    {
      tone: { senderTcp: 'ok', receiverTcp: 'ok', receiverApp: 'ok' },
      text: { receiverTcp: '1 · 2 · 3', receiverApp: 'read() → 2, 3' },
      label: { senderTcp: 'scenes.tcpDelivery.dropped', receiverTcp: 'scenes.tcpDelivery.inOrder' },
      tokens: [seg('s1', RIGHT, 'ok'), seg('s2', RIGHT, 'ok'), seg('s3', RIGHT, 'ok'), ack('ACK 4')],
    },
    // 5: flow control: a slow reader's window shrinks to 0 and the sender waits
    {
      tone: { senderTcp: 'muted', receiverTcp: 'bad', receiverApp: 'muted' },
      label: { senderTcp: 'scenes.tcpDelivery.waits', receiverTcp: 'scenes.tcpDelivery.bufferFull', receiverApp: 'scenes.tcpDelivery.notReading' },
      tokens: [ack('window = 0', 'bad')],
    },
  ],
}
