public sealed interface PaymentResult
        permits Approved, Declined, Pending { }

public record Approved(String transactionId) implements PaymentResult { }   // records are final
public record Declined(String reason) implements PaymentResult { }

public non-sealed class Pending implements PaymentResult { }  // reopens this branch

// Every permitted subclass must be final, sealed or non-sealed.
