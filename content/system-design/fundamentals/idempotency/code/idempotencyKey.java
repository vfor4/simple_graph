// The client generates one key per logical operation (a UUID) and sends it
// with every retry:  POST /payments   Idempotency-Key: 6f1c...
@PostMapping("/payments")
public ResponseEntity<PaymentResponse> pay(
        @RequestHeader("Idempotency-Key") String key,
        @RequestBody PaymentRequest req) {

    // 1. Claim the key. The primary key on idempotency_keys.key makes this atomic:
    //    only one request can insert it, even if two retries arrive together.
    Optional<IdempotencyRecord> existing = keys.tryInsert(key, hash(req));

    if (existing.isPresent()) {
        IdempotencyRecord r = existing.get();
        if (!r.requestHash().equals(hash(req)))
            return ResponseEntity.unprocessableEntity().build(); // same key, different body
        if (r.isInProgress())
            return ResponseEntity.status(409).build();           // first attempt still running
        return r.storedResponse();                               // replay the saved result
    }

    // 2. First time we see this key: do the work and save the response with the key.
    PaymentResponse res = payments.charge(req);
    keys.complete(key, 201, res);
    return ResponseEntity.status(201).body(res);
}
