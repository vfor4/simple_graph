@Service
class OrderService {
    @Transactional
    void placeOrder(Order order) {
        repository.save(order);
        events.publishEvent(new OrderPlaced(order.id(), order.email(), order.total()));
        // ... more work; the transaction may still roll back here
    }
}

@Component
class OrderNotifications {

    // Runs only AFTER the publishing transaction commits (the default phase)
    @TransactionalEventListener
    void sendEmail(OrderPlaced event) {
        mail.send(event.email());           // never mails about a rolled-back order
    }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_ROLLBACK)
    void logFailure(OrderPlaced event) { ... }

    // Writing to the database after commit: the old transaction is finished,
    // so changes made through it are NOT committed. Start a new one:
    @TransactionalEventListener
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    void recordOutbox(OrderPlaced event) { outbox.save(...); }
}

// Published outside any transaction? The listener is NOT called,
// unless @TransactionalEventListener(fallbackExecution = true).
