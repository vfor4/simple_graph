// Send read-only transactions to a replica, everything else to the primary.
public class ReplicaRoutingDataSource extends AbstractRoutingDataSource {
    @Override
    protected Object determineCurrentLookupKey() {
        return TransactionSynchronizationManager.isCurrentTransactionReadOnly()
                ? "replica" : "primary";
    }
}
// Register both DataSources as targetDataSources and wrap the router in a
// LazyConnectionDataSourceProxy, so the connection is chosen only after the
// transaction's read-only flag is known.

@Transactional(readOnly = true)          // -> replica (may lag a little behind)
public List<Order> history(long userId) { return orders.findByUser(userId); }

@Transactional                           // -> primary
public void place(Order o) { orders.save(o); }

// Read-your-writes: right after a user changes something, read it from the
// primary (or wait until the replica has caught up), or they may not see it.
