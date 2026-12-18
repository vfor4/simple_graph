class RequestMetrics {
    // Many threads increment, rarely read: LongAdder spreads contention over cells
    private final LongAdder requests = new LongAdder();
    private final ConcurrentHashMap<String, LongAdder> perPath = new ConcurrentHashMap<>();

    void onRequest(String path) {
        requests.increment();
        perPath.computeIfAbsent(path, p -> new LongAdder()).increment();
    }

    long total() {
        return requests.sum();     // not an atomic snapshot while updates continue
    }
}
