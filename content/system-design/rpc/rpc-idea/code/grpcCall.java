// The same call today with gRPC: the stub is generated from a .proto file.
//   service Calculator { rpc Add(AddRequest) returns (AddReply); }
ManagedChannel channel = ManagedChannelBuilder
        .forAddress("calc.internal", 9000)
        .usePlaintext()                            // no TLS: local development only
        .build();
CalculatorGrpc.CalculatorBlockingStub calc = CalculatorGrpc.newBlockingStub(channel);

try {
    AddReply reply = calc
            .withDeadlineAfter(2, TimeUnit.SECONDS) // a remote call needs a time limit
            .add(AddRequest.newBuilder().setA(2).setB(3).build());
    int sum = reply.getSum();
} catch (StatusRuntimeException e) {
    // A local add() never ends up here: UNAVAILABLE, DEADLINE_EXCEEDED, ...
    Status.Code code = e.getStatus().getCode();
}
