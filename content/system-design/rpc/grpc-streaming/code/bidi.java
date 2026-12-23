// Bidirectional streaming: both sides send whenever they like, on one call.
//   rpc Chat(stream ChatMessage) returns (stream ChatMessage);
@Override
public StreamObserver<ChatMessage> chat(StreamObserver<ChatMessage> toClient) {
    return new StreamObserver<>() {
        public void onNext(ChatMessage fromClient) {
            toClient.onNext(message("got " + fromClient.getText()));  // answer right away...
        }
        public void onError(Throwable t) { room.leave(toClient); }
        public void onCompleted() { toClient.onCompleted(); }         // client done → close our side too
    };
}

// ...or push without being asked, from anywhere that holds toClient (one thread at a time):
room.broadcast(member -> member.onNext(message("Ana joined")));
