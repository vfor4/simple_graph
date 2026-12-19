// Token bucket: holds up to `capacity` tokens, refilled at `refillPerSecond`.
// Each request takes one token; with no token left, the request is rejected.
// Allows bursts up to `capacity`, and an average rate of `refillPerSecond`.
public final class TokenBucket {
    private final long capacity;
    private final double refillPerNano;
    private double tokens;
    private long lastRefill = System.nanoTime();

    public TokenBucket(long capacity, double refillPerSecond) {
        this.capacity = capacity;
        this.refillPerNano = refillPerSecond / 1_000_000_000.0;
        this.tokens = capacity;                       // start full
    }

    public synchronized boolean tryAcquire() {
        long now = System.nanoTime();
        tokens = Math.min(capacity, tokens + (now - lastRefill) * refillPerNano);
        lastRefill = now;                             // refill lazily, no background thread
        if (tokens < 1) return false;
        tokens -= 1;
        return true;
    }
}
