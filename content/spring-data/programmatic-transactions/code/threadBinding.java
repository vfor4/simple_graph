tx.executeWithoutResult(s -> {
    orders.save(order);                  // finds the connection bound to this thread

    TransactionSynchronizationManager.isActualTransactionActive();   // true

    executor.submit(() -> {
        TransactionSynchronizationManager.isActualTransactionActive();   // false: another thread
        audits.save(entry);              // its own connection: NOT part of our transaction
    });

    throw new IllegalStateException();   // rolls back the order, but not the audit row
});

// Same for @Async methods, parallel streams and CompletableFuture.supplyAsync.
