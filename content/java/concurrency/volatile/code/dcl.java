class Client {
    private static volatile Client instance;     // volatile is required

    static Client get() {
        Client local = instance;                 // one volatile read on the fast path
        if (local == null) {
            synchronized (Client.class) {
                local = instance;
                if (local == null) {
                    instance = local = new Client();
                }
            }
        }
        return local;
    }
}
// Without volatile, another thread may see a non-null reference
// to an object whose constructor writes are not yet visible.
