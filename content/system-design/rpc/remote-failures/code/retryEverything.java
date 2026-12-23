// WRONG: retries every failure of a call that is not idempotent.
for (int attempt = 1; attempt <= 3; attempt++) {
    try {
        return payments.charge(ChargeRequest.newBuilder()
                .setCardId(card).setAmountCents(5_000).build());   // no request id
    } catch (StatusRuntimeException e) {
        // DEADLINE_EXCEEDED: the charge may have gone through. Retrying charges again.
        // INVALID_ARGUMENT: retrying cannot help; the request is wrong.
    }
}
