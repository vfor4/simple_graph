// Sliding window counter: estimates the requests in the last `windowMillis`
// from the count of the current fixed window plus the previous window's count,
// weighted by how much of the previous window still overlaps the sliding one.
public final class SlidingWindowCounter {
    private final int limit;
    private final long windowMillis;
    private long currentStart;
    private int current, previous;

    public SlidingWindowCounter(int limit, long windowMillis) {
        this.limit = limit;
        this.windowMillis = windowMillis;
    }

    public synchronized boolean tryAcquire() {
        long now = System.currentTimeMillis();
        long start = now - now % windowMillis;              // the fixed window `now` falls in
        if (start != currentStart) {                        // a new window began
            previous = start - currentStart == windowMillis ? current : 0;
            current = 0;
            currentStart = start;
        }
        double overlap = 1.0 - (double) (now - start) / windowMillis;
        double estimate = previous * overlap + current;     // requests in the last window
        if (estimate + 1 > limit) return false;             // this one would go over: 429
        current++;
        return true;
    }
}
