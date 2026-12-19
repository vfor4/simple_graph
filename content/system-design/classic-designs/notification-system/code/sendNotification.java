// API: validate, apply user preferences, then enqueue one job per channel.
public void notify(NotificationRequest req) {
    // The caller supplies an id; a repeated request must not notify twice.
    if (!sent.claim(req.notificationId())) return;

    UserSettings s = settings.of(req.userId());
    for (Channel ch : req.channels()) {                // PUSH, EMAIL, SMS
        if (!s.allows(ch, req.category())) continue;   // opt-outs, quiet hours
        if (!perUserLimiter.allow(req.userId(), ch)) continue;  // don't spam
        queues.publish(ch, new DeliveryJob(req.notificationId(), req.userId(),
                ch, req.template(), req.params()));
    }
}
// Separate queues per channel: a slow SMS provider cannot delay push notifications.
