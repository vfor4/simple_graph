// Acknowledge (commit the offset) only AFTER the work is done.
// Kafka with Spring: ack mode MANUAL
//   spring.kafka.listener.ack-mode=manual
//   spring.kafka.consumer.enable-auto-commit=false
@KafkaListener(topics = "orders", groupId = "billing")
public void onOrder(ConsumerRecord<String, String> record, Acknowledgment ack) {
    billing.createInvoice(record.value());   // must be idempotent: may be redelivered
    ack.acknowledge();                        // crash before this line -> message is redelivered
}
// Committing before processing gives at-most-once: a crash loses the message.
