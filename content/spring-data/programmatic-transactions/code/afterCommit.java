tx.executeWithoutResult(s -> {
    Order o = orders.save(order);

    TransactionSynchronizationManager.registerSynchronization(
        new TransactionSynchronization() {
            @Override
            public void afterCommit() {          // only if the commit succeeded
                events.publish(new OrderPlaced(o.getId()));
            }
        });
});

// Inside a @Transactional method the same call works: the hook runs
// after the OUTER transaction commits, not when this callback returns.
