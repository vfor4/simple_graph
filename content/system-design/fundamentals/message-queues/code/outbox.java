// Dual-write problem: saving the order and publishing the event are two systems.
// If the app crashes between them, the event is lost (or sent for an order never saved).

// Transactional outbox: write the event into an outbox table in the SAME transaction.
@Transactional
public void placeOrder(Order order) {
    orderRepository.save(order);
    outboxRepository.save(new OutboxEvent(
            UUID.randomUUID(), "OrderPlaced", order.getId(), toJson(order)));
}   // both rows commit together, or neither does

// A separate relay publishes outbox rows to the broker and marks them sent.
@Scheduled(fixedDelay = 1000)
public void relay() {
    for (OutboxEvent e : outboxRepository.findUnsent(100)) {
        kafka.send("orders", e.aggregateId().toString(), e.payload()).join();
        outboxRepository.markSent(e.id());
    }
}
// A crash after send() but before markSent() publishes the event again,
// so consumers must be idempotent (at-least-once delivery).
// Change data capture (e.g. Debezium reading the database log) can replace the poller.
