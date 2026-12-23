// Client: one id per logical action, created once and sent with every retry.
String actionId = UUID.randomUUID().toString();
PerformActionRequest request = PerformActionRequest.newBuilder()
        .setActionId(actionId).setText("hello").build();

for (int attempt = 1; ; attempt++) {
    try {
        return stub.withDeadlineAfter(2, TimeUnit.SECONDS).performAction(request);
    } catch (StatusRuntimeException e) {
        Status.Code code = e.getStatus().getCode();
        boolean retryable = code == Status.Code.UNAVAILABLE || code == Status.Code.DEADLINE_EXCEEDED;
        if (!retryable || attempt == 4) throw e;
        Thread.sleep(backoffWithJitter(attempt));    // then the same request, same actionId
    }
}

// Server: run each action id once; a repeat gets the stored response.
// Simplified: concurrent duplicates need an atomic claim (see the Idempotency topic).
PerformActionResponse handle(PerformActionRequest request) {
    PerformActionResponse earlier = actionLog.get(request.getActionId());
    if (earlier != null) return earlier;             // a retry: do not run it again
    PerformActionResponse response = chat.addMessage(request.getText());
    actionLog.put(request.getActionId(), response);  // ideally in the same transaction
    return response;
}
