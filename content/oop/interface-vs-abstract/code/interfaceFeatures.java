public interface PaymentMethod {
    int MAX_RETRIES = 3;                         // implicitly public static final

    Receipt pay(Money amount);                   // abstract

    default Receipt payWithRetry(Money amount) { // default (Java 8)
        for (int i = 1; ; i++) {
            try {
                return pay(amount);
            } catch (TransientException e) {
                if (i == MAX_RETRIES) throw e;
                log(e);
            }
        }
    }

    static PaymentMethod none() {                // static (Java 8)
        return amount -> { throw new UnsupportedOperationException(); };
    }

    private void log(Exception e) {              // private (Java 9): a helper for the default
        System.err.println(describe(e));         // methods, invisible to implementing classes
    }

    private static String describe(Exception e) { // private static (Java 9): callable from
        return "retrying: " + e.getMessage();     // static and default methods alike
    }
}
