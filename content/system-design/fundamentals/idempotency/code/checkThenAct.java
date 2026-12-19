// BROKEN: two retries running at the same time both pass the check.
public void pay(String key, PaymentRequest req) {
    if (keys.exists(key)) return;       // T1: false   T2: false
    gateway.charge(req);                // T1: charges T2: charges again
    keys.save(key);
}

// FIX: let the database decide atomically with a unique constraint.
public void pay(String key, PaymentRequest req) {
    try {
        keys.insert(key);               // only one request can insert the key
    } catch (DuplicateKeyException e) {
        return;                         // someone else owns this operation
    }
    gateway.charge(req);
}
