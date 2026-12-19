// Worker: render, send through the provider, retry transient failures, record status.
@KafkaListener(topics = "notifications-push", groupId = "push-workers")
public void onJob(DeliveryJob job) {
    for (DeviceToken token : devices.tokensOf(job.userId())) {
        String body = templates.render(job.template(), job.params(), token.locale());
        try {
            provider.send(token, body);                 // APNs (iOS) or FCM (Android)
            log.recordDelivered(job.notificationId(), token);
        } catch (InvalidTokenException e) {
            devices.remove(token);                      // app uninstalled: stop sending
        } catch (TransientProviderException e) {
            throw e;   // error handler retries with exponential backoff, then dead-letters
        }
    }
}
// Delivery is at-least-once; the provider call per (notificationId, token) should be
// recorded so a retried job skips tokens that already succeeded.
