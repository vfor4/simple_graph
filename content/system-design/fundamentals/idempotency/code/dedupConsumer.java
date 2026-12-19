// Message brokers deliver at least once, so the same event can arrive twice.
@KafkaListener(topics = "order-paid")
@Transactional
public void onOrderPaid(OrderPaidEvent event) {
    // INSERT ... ON CONFLICT DO NOTHING (PostgreSQL) returns 0 rows for a duplicate.
    int inserted = jdbc.update("""
        INSERT INTO processed_events (event_id) VALUES (?)
        ON CONFLICT (event_id) DO NOTHING
        """, event.id());

    if (inserted == 0) return;          // already handled: skip

    shipping.createShipment(event.orderId());
    // The marker and the shipment commit in the same transaction:
    // either both are saved or neither is, so a crash cannot lose or repeat the work.
}
