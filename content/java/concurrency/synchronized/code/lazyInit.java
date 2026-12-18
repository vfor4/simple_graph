private volatile PaymentClient client;

PaymentClient client() {
    PaymentClient local = client;
    if (local == null) {
        synchronized (this) {
            local = client;
            if (local == null) {
                client = local = PaymentClient.connect();
            }
        }
    }
    return local;
}
