@Service
class AuditLog {
    @Transactional(propagation = Propagation.REQUIRES_NEW)   // suspends the caller's transaction
    public void record(String message) {
        jdbc.update("insert into audit values (?)", message); // commits on its own
    }
}

@Service
class OrderService {
    @Transactional
    public void place(Order order) {
        auditLog.record("attempt " + order.id());   // committed immediately
        orders.save(order);
        throw new PaymentDeclinedException();        // rolls back the order only
    }
}

// Afterwards: no order row, but the audit row "attempt 42" is kept.
