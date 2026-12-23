// Automatic retries configured on the channel (gRPC service config).
// Only for methods that are safe to repeat, and only for transient codes.
Map<String, Object> retryPolicy = Map.of(
        "maxAttempts", 4.0,                           // numbers are doubles in this map
        "initialBackoff", "0.1s",
        "maxBackoff", "1s",
        "backoffMultiplier", 2.0,
        "retryableStatusCodes", List.of("UNAVAILABLE"));
Map<String, Object> methodConfig = Map.of(
        "name", List.of(Map.of("service", "chat.v1.ChatService", "method", "GetTimeline")),
        "retryPolicy", retryPolicy);

ManagedChannel channel = Grpc.newChannelBuilder("chat.internal:9090", InsecureChannelCredentials.create())
        .defaultServiceConfig(Map.of("methodConfig", List.of(methodConfig)))
        .enableRetry()
        .build();
