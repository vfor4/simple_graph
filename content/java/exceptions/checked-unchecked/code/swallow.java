try {
    sendInvoice(order);
} catch (Exception e) {
    // TODO handle            <- the failure disappears without a trace
}

try {
    sendInvoice(order);
} catch (MailException e) {
    log.warn("Invoice for order {} not sent, will retry", order.id(), e);
    retryQueue.add(order);    // handled: logged with stack trace and recovered
}
