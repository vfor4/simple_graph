import type { DArrow, DiagramSpec } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Steps follow the captions in src/content/animations/codegen.ts.
// viewBox 420 × 300: the .proto file and the two generators, what they produce, the code you
// write against it, and the HTTP/2 request one call becomes.

const arrow = (from: DArrow['from'], to: DArrow['to'], tone: Tone = 'accent'): DArrow => ({ from, to, tone })
// SVG text collapses repeated spaces: indents and gaps use non-breaking ones.
const NB = '\u00a0'
const LATER = ['messages', 'plugin', 'grpcClass', 'client', 'server', 'wire']

export const CODEGEN: DiagramSpec = {
  height: 300,
  label: 'scenes.codegen.label',
  boxes: [
    { id: 'proto', x: 10, y: 10, w: 124, h: 134, title: 'scenes.codegen.proto', align: 'start', text: ['message', `${NB}${NB}SendRequest`, `${NB}${NB}SendReply`, 'service', `${NB}${NB}ChatService`, `${NB}${NB}rpc Send`] },
    { id: 'protoc', x: 148, y: 10, w: 124, h: 56, title: 'scenes.codegen.compiler', text: 'protoc' },
    { id: 'plugin', x: 148, y: 80, w: 124, h: 64, title: 'scenes.codegen.plugin', text: ['protoc-gen-', 'grpc-java'] },
    { id: 'messages', x: 286, y: 10, w: 124, h: 56, title: 'scenes.codegen.messages', text: ['SendRequest', 'SendReply'] },
    { id: 'grpcClass', x: 286, y: 80, w: 124, h: 64, title: 'scenes.codegen.serviceClass', text: ['ChatServiceGrpc', '…BlockingStub', '…ImplBase'] },
    { id: 'client', x: 10, y: 160, w: 124, h: 56, title: 'scenes.codegen.client', text: 'stub.send(req)' },
    { id: 'server', x: 286, y: 160, w: 124, h: 56, title: 'scenes.codegen.server', text: ['ChatServiceImpl', 'extends …ImplBase'] },
    { id: 'wire', x: 10, y: 232, w: 400, h: 60, title: 'scenes.codegen.wire', align: 'start', text: [`:method POST${NB}${NB}${NB}:path /chat.v1.ChatService/Send`, 'content-type: application/grpc'] },
  ],
  frames: [
    // 0: you write the .proto file: messages and a service
    {
      hide: LATER,
      tone: { proto: 'accent' },
    },
    // 1: protoc generates one class per message
    {
      hide: ['plugin', 'grpcClass', 'client', 'server', 'wire'],
      tone: { protoc: 'accent', messages: 'accent' },
      arrows: [arrow([134, 38] as const, 'protoc.l'), arrow('protoc.r', 'messages.l')],
    },
    // 2: the gRPC plugin generates the service class: stubs and ImplBase
    {
      hide: ['client', 'server', 'wire'],
      tone: { plugin: 'accent', grpcClass: 'accent', messages: 'ok' },
      arrows: [arrow([134, 112] as const, 'plugin.l'), arrow('plugin.r', 'grpcClass.l')],
    },
    // 3: the server extends ImplBase and overrides send()
    {
      hide: ['client', 'wire'],
      tone: { grpcClass: 'ok', server: 'accent', messages: 'ok' },
      arrows: [arrow('grpcClass.b', 'server.t')],
    },
    // 4: the client calls the generated stub as if it were local
    {
      hide: ['wire'],
      tone: { grpcClass: 'ok', messages: 'ok', server: 'ok', client: 'accent' },
      arrows: [arrow('client.r', 'server.l')],
    },
    // 5: on the wire the call is an HTTP/2 POST to /package.Service/Method
    {
      tone: { client: 'accent', server: 'ok', wire: 'accent', proto: 'accent' },
      arrows: [arrow('client.b', [72, 232] as const)],
    },
  ],
}
