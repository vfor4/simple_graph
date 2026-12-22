@Service
class AuditLog {
    private final TransactionTemplate requiresNewTx;   // PROPAGATION_REQUIRES_NEW

    public void record(String message) {
        requiresNewTx.executeWithoutResult(s ->                     // suspends the caller's transaction
            jdbc.update("insert into audit values (?)", message));  // commits on its own
    }
}

@Service
class OrderService {
    public void place(Order order) {
        tx.executeWithoutResult(s -> {                  // T1 (REQUIRED)
            auditLog.record("attempt " + order.id());   // T2: committed immediately
            orders.save(order);
            throw new PaymentDeclinedException();       // rolls back T1 only
        });
    }
}

// Afterwards: no order row, but the audit row "attempt 42" is kept.
