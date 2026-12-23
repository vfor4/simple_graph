// The server: extend the generated ImplBase and override the method.
class ChatServiceImpl extends ChatServiceGrpc.ChatServiceImplBase {
    @Override
    public void send(SendRequest request, StreamObserver<SendReply> responseObserver) {
        if (request.getText().isBlank()) {
            responseObserver.onError(Status.INVALID_ARGUMENT
                    .withDescription("text must not be blank")
                    .asRuntimeException());
            return;
        }
        String id = chats.add(request.getChatId(), request.getText());
        responseObserver.onNext(SendReply.newBuilder().setMessageId(id).build());
        responseObserver.onCompleted();                       // unary: one response, then done
    }
}

Server server = Grpc.newServerBuilderForPort(9090, InsecureServerCredentials.create())
        .addService(new ChatServiceImpl())
        .addService(ProtoReflectionServiceV1.newInstance())   // lets grpcurl discover the methods
        .build()
        .start();                                             // Netty now accepts calls
server.awaitTermination();
