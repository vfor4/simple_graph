// BROKEN: the server makes a new key for every request.
@PostMapping("/payments")
public PaymentResponse pay(@RequestBody PaymentRequest req) {
    String key = UUID.randomUUID().toString();  // attempt 1: K1, retry: K2
    keys.insert(key);                           // K2 is new, so it is never a duplicate
    return payments.charge(req);                // the retry charges again
}

// FIX: the client makes the key once and sends it with every retry.
String key = UUID.randomUUID().toString();      // once, when the user clicks Pay
for (int attempt = 1; attempt <= 3; attempt++) {
    try {
        return api.pay(key, req);               // same Idempotency-Key on every attempt
    } catch (TimeoutException e) {
        // the charge may have happened: retry with the SAME key
    }
}

// ALSO OK: a key the server derives from business data, not from the request.
keys.insert("capture:" + req.orderId());        // a retry for the same order collides
