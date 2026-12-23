// The caller gives the whole operation 2 seconds.
CheckoutReply reply = checkout.withDeadlineAfter(2, TimeUnit.SECONDS).checkout(request);

// Server side: that deadline arrived in the grpc-timeout header and sits in the current Context.
@Override
public void checkout(CheckoutRequest request, StreamObserver<CheckoutReply> responseObserver) {
    Deadline deadline = Context.current().getDeadline();   // a bit less than 2 s by now
    // Calls made here inherit it: when the caller gives up, these give up too,
    // instead of working for an answer nobody is waiting for.
    QuoteReply quote = pricing.quote(toQuote(request));
    ReserveReply stock = inventory.reserve(toReserve(request));
    responseObserver.onNext(toReply(quote, stock));
    responseObserver.onCompleted();
}
