import type { TopicAnimation } from '../types'

export const codegenAnimation: TopicAnimation = {
  scene: 'codegen',
  code: 'chatService',
  // Lines in content/system-design/rpc/grpc/code/chatService.java:
  // 3 = package, 7 = message SendRequest, 16 = service, 17 = rpc Send
  steps: [{ line: 7 }, { line: 7 }, { line: 16 }, { line: 17 }, { line: 17 }, { line: 3 }],
  text: {
    en: {
      title: 'From a .proto file to a call on the wire',
      steps: [
        'You write one file, `chat_service.proto`: the messages (`SendRequest`, `SendReply`) and a service with one method, `rpc Send`. Nothing else is written by hand for the networking.',
        '`protoc` reads it and generates one Java class per message, with a builder, getters, `toByteArray()` and `parseFrom()`.',
        'The gRPC plugin, `protoc-gen-grpc-java`, reads the service part and generates `ChatServiceGrpc`: client stubs (blocking, async, future) and `ChatServiceImplBase` for the server. Build plugins for Maven and Gradle run both generators on every build.',
        'On the server you extend `ChatServiceImplBase` and override `send(request, responseObserver)`, then register it with the server builder.',
        'On the client you call `stub.send(request)` like a local method. The generated stub does the marshalling and talks to the network through a `ManagedChannel`.',
        'On the wire, the call is an HTTP/2 `POST` whose path is built from the `.proto`: package `chat.v1`, service `ChatService`, method `Send`. The body carries the protobuf bytes; the result comes back in a `grpc-status` trailer.',
      ],
    },
    vi: {
      title: 'Từ một file .proto đến một lời gọi trên dây',
      steps: [
        'Bạn viết một file, `chat_service.proto`: các message (`SendRequest`, `SendReply`) và một service với một method, `rpc Send`. Phần mạng không cần viết tay thêm gì.',
        '`protoc` đọc nó và sinh mỗi message một lớp Java, với builder, getter, `toByteArray()` và `parseFrom()`.',
        'Plugin gRPC, `protoc-gen-grpc-java`, đọc phần service và sinh ra `ChatServiceGrpc`: các client stub (blocking, async, future) và `ChatServiceImplBase` cho server. Plugin build cho Maven và Gradle chạy cả hai bộ sinh code mỗi lần build.',
        'Ở server, bạn kế thừa `ChatServiceImplBase` và override `send(request, responseObserver)`, rồi đăng ký nó với server builder.',
        'Ở client, bạn gọi `stub.send(request)` như một method cục bộ. Stub được sinh ra lo việc marshal và nói chuyện với mạng qua một `ManagedChannel`.',
        'Trên dây, lời gọi là một `POST` HTTP/2 có path được dựng từ file `.proto`: package `chat.v1`, service `ChatService`, method `Send`. Body chở các byte protobuf; kết quả quay về trong trailer `grpc-status`.',
      ],
    },
  },
}
