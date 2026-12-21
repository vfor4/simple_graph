// Leaky bucket: requests wait in a queue of `capacity` slots, and a worker
// lets them out at a constant `ratePerSecond`, however fast they arrive.
// A burst is smoothed: it waits in the queue, and what does not fit is dropped.
public final class LeakyBucket {
    private final BlockingQueue<Runnable> queue;
    private final ScheduledExecutorService worker = Executors.newSingleThreadScheduledExecutor();

    public LeakyBucket(int capacity, long ratePerSecond) {
        this.queue = new ArrayBlockingQueue<>(capacity);
        long interval = 1_000_000_000L / ratePerSecond;  // 2/s → one every 0.5 s
        worker.scheduleAtFixedRate(this::leakOne, interval, interval, TimeUnit.NANOSECONDS);
    }

    public boolean submit(Runnable request) {
        return queue.offer(request);                  // false when full: answer 429
    }

    private void leakOne() {
        Runnable next = queue.poll();                 // at most one request per tick
        if (next != null) next.run();
    }
}
