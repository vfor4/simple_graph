class Counter {
    private volatile int count = 0;

    void increment() {
        count++;          // read, add, write: three steps, not atomic
    }
}
// Two threads x 10_000 increments often end below 20_000.

class SafeCounter {
    private final AtomicInteger count = new AtomicInteger();

    void increment() {
        count.incrementAndGet();   // atomic read-modify-write (CAS)
    }
}
