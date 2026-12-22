// 1. Any RuntimeException or Error thrown from the callback: rollback, then rethrown.
tx.executeWithoutResult(s -> {
    orders.save(order);
    throw new IllegalStateException();   // rolled back, exception reaches the caller
});

// 2. Checked exceptions cannot be thrown: the callback declares none. Wrap them.
tx.executeWithoutResult(s -> {
    try {
        files.write(report);             // throws IOException
    } catch (IOException e) {
        throw new UncheckedIOException(e);   // rolled back
    }
});

// 3. Catching inside the callback means it returns normally: COMMIT.
tx.executeWithoutResult(s -> {
    orders.save(order);
    try {
        payments.charge(order);
    } catch (PaymentException e) {
        log.warn("charge failed", e);    // the order row is committed!
        s.setRollbackOnly();             // fix: mark rollback explicitly
    }
});
