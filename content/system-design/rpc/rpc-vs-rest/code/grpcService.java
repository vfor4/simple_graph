// The same feature as RPC with gRPC: named functions, defined in a .proto file.
//   service ChatService {
//     rpc PerformAction(PerformActionRequest) returns (PerformActionResponse);
//     rpc StreamTimeline(StreamTimelineRequest) returns (stream TimelineEvent);
//   }
class ChatServiceImpl extends ChatServiceGrpc.ChatServiceImplBase {

    @Override  // one function takes a command: send_message, stop_reply, retry_reply...
    public void performAction(PerformActionRequest request, StreamObserver<PerformActionResponse> reply) {
        if (!chats.exists(request.getChatId())) {
            reply.onError(Status.NOT_FOUND.withDescription("no chat " + request.getChatId()).asRuntimeException());
            return;
        }
        chats.apply(request);
        reply.onNext(PerformActionResponse.newBuilder().setAcceptTime(now()).build());
        reply.onCompleted();                          // unary: exactly one response
    }

    @Override  // streaming is part of the protocol: the call stays open
    public void streamTimeline(StreamTimelineRequest request, StreamObserver<TimelineEvent> events) {
        chats.subscribe(request.getChatId(), events::onNext);
    }
}
