// gRPC inside a Spring Boot app with the Spring gRPC project (spring-grpc).
// The service is an ordinary bean: constructor injection, transactions, and so on.
@Service
class ChatGrpcService extends ChatServiceGrpc.ChatServiceImplBase {
    private final ChatRepository chats;

    ChatGrpcService(ChatRepository chats) {
        this.chats = chats;
    }

    @Override
    public void send(SendRequest request, StreamObserver<SendReply> responseObserver) {
        String id = chats.add(request.getChatId(), request.getText());
        responseObserver.onNext(SendReply.newBuilder().setMessageId(id).build());
        responseObserver.onCompleted();
    }
}

// application.properties
//   spring.grpc.server.port=9090    gRPC on its own port (Netty)
//   server.port=8080                Spring Web (Tomcat) keeps serving REST
