// Round robin: each backend in turn. Fair when backends and requests are similar.
private final AtomicInteger next = new AtomicInteger();

Backend roundRobin(List<Backend> healthy) {
    int i = Math.floorMod(next.getAndIncrement(), healthy.size());
    return healthy.get(i);
}

// Least connections: pick the backend with the fewest requests in flight.
// Better when request durations vary a lot (some take 10 ms, some 10 s).
Backend leastConnections(List<Backend> healthy) {
    return healthy.stream()
            .min(Comparator.comparingInt(Backend::activeRequests))
            .orElseThrow();
}

// "Power of two choices": pick two at random and take the less loaded one.
// Nearly as good as least connections without scanning every backend.
Backend powerOfTwo(List<Backend> healthy) {
    var rnd = ThreadLocalRandom.current();
    Backend a = healthy.get(rnd.nextInt(healthy.size()));
    Backend b = healthy.get(rnd.nextInt(healthy.size()));
    return a.activeRequests() <= b.activeRequests() ? a : b;
}
