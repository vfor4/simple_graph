// Retry a failing message a few times with backoff, then move it to a dead-letter
// topic so one bad ("poison") message does not block the partition forever.
@Bean
public DefaultErrorHandler errorHandler(KafkaTemplate<Object, Object> template) {
    var recoverer = new DeadLetterPublishingRecoverer(template);   // -> "<topic>-dlt"
    var backoff = new ExponentialBackOffWithMaxRetries(3);
    backoff.setInitialInterval(1_000);
    backoff.setMultiplier(2.0);
    var handler = new DefaultErrorHandler(recoverer, backoff);
    handler.addNotRetryableExceptions(JsonParseException.class);  // retrying won't help
    return handler;
}
// Then: alert on the DLT, inspect, fix, and replay the messages.
