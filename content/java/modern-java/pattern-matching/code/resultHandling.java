sealed interface PaymentResult permits Approved, Declined, NeedsVerification {}
record Approved(String transactionId) implements PaymentResult {}
record Declined(String reason, boolean retryable) implements PaymentResult {}
record NeedsVerification(URI redirectUrl) implements PaymentResult {}

ResponseEntity<?> toResponse(PaymentResult result) {
    return switch (result) {
        case Approved(var id) ->
            ResponseEntity.ok(Map.of("transactionId", id));
        case Declined(var reason, var retryable) when retryable ->
            ResponseEntity.status(503).body(Map.of("error", reason, "retry", true));
        case Declined(var reason, _) ->
            ResponseEntity.status(402).body(Map.of("error", reason));
        case NeedsVerification(var url) ->
            ResponseEntity.status(303).location(url).build();
    };
}
