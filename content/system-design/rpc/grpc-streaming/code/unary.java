// Unary: one request in, one response out.  rpc Send(SendRequest) returns (SendReply);
// Server
@Override
public void send(SendRequest request, StreamObserver<SendReply> responseObserver) {
    String id = chats.add(request.getChatId(), request.getText());
    responseObserver.onNext(SendReply.newBuilder().setMessageId(id).build()); // the one response
    responseObserver.onCompleted();                                          // status OK, call ends
}

// Client: blocks until the response and the status have arrived
SendReply reply = stub.send(request);
