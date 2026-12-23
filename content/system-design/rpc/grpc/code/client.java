// The client: one channel per server address, created once and shared.
ManagedChannel channel = Grpc.newChannelBuilder("localhost:9090", InsecureChannelCredentials.create())
        .build();
ChatServiceGrpc.ChatServiceBlockingStub chat = ChatServiceGrpc.newBlockingStub(channel);

try {
    SendReply reply = chat
            .withDeadlineAfter(2, TimeUnit.SECONDS)           // sent along as grpc-timeout
            .send(SendRequest.newBuilder().setChatId("demo").setText("hello").build());
    String id = reply.getMessageId();
} catch (StatusRuntimeException e) {
    switch (e.getStatus().getCode()) {
        case INVALID_ARGUMENT -> showError(e.getStatus().getDescription());
        case UNAVAILABLE, DEADLINE_EXCEEDED -> retryLaterIfSafe();
        default -> throw e;
    }
}

channel.shutdown();                                           // on application shutdown
