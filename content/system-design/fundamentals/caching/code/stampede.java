// Cache stampede: a hot key expires and 1,000 concurrent requests all miss
// and all query the database for the same row.

// Request coalescing inside one JVM: only the first caller loads the value,
// the others wait for the same future.
private final ConcurrentHashMap<String, CompletableFuture<Product>> inFlight =
        new ConcurrentHashMap<>();

public Product get(long id) {
    String key = "product:" + id;
    Product cached = redis.opsForValue().get(key);
    if (cached != null) return cached;

    CompletableFuture<Product> f = inFlight.computeIfAbsent(key, k ->
            CompletableFuture.supplyAsync(() -> {
                Product p = productRepository.findById(id).orElseThrow();
                redis.opsForValue().set(k, p, Duration.ofMinutes(10));
                return p;
            }).whenComplete((v, e) -> inFlight.remove(k)));
    return f.join();
}

// Across many servers, use a short-lived lock in Redis (SET key NX PX 5000)
// so only one server reloads, or refresh hot keys before they expire.
// Spring: @Cacheable(value = "products", sync = true) coalesces per JVM.
