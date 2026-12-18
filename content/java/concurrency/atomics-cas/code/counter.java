class Counters {
    private int plain;                                   // count++ is read, add, write: not atomic
    private final AtomicInteger atomic = new AtomicInteger();

    void hit() {
        plain++;                                         // lost updates under contention
        atomic.incrementAndGet();                        // one atomic read-modify-write
    }
}

// 4 threads x 1_000_000 hits:
//   plain           -> usually less than 4_000_000
//   atomic.get()    -> exactly 4_000_000
