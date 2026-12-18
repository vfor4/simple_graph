public class PaymentFailedException extends RuntimeException {
    public PaymentFailedException(String message) {
        super(message);
    }

    public PaymentFailedException(String message, Throwable cause) {
        super(message, cause);          // keeps the original stack trace
    }
}

try {
    gateway.charge(card, amount);
} catch (GatewayTimeoutException e) {
    throw new PaymentFailedException("Charge timed out for order " + orderId, e);
}
