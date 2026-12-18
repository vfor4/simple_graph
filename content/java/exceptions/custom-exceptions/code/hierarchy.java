public abstract class OrderException extends RuntimeException {
    protected OrderException(String message) { super(message); }
}

public final class OrderNotFoundException extends OrderException {
    public OrderNotFoundException(long id) { super("Order " + id + " not found"); }
}

public final class OrderAlreadyShippedException extends OrderException {
    public OrderAlreadyShippedException(long id) { super("Order " + id + " already shipped"); }
}

// Callers can catch one specific case, or the whole family:
try {
    orders.cancel(id);
} catch (OrderAlreadyShippedException e) {
    offerReturn(id);
} catch (OrderException e) {
    showError(e.getMessage());
}
