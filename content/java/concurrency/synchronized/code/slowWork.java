public void refresh() {
    Config fresh = client.fetchConfig(); // slow call, no lock held
    synchronized (lock) {
        this.config = fresh;             // quick update under the lock
    }
}
