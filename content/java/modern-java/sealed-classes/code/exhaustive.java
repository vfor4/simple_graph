String message(PaymentResult result) {
    return switch (result) {
        case Approved a -> "Paid: " + a.transactionId();
        case Declined d -> "Declined: " + d.reason();
        case Pending p  -> "Waiting for confirmation";
    };   // no default: the compiler knows these are all the cases
}

// If someone adds `Refunded` to the permits list, this switch stops compiling
// until the new case is handled.
