class HitCounter {
    private int hits = 0;

    void hit() {
        hits++;           // read hits, add 1, write hits
    }

    int get() { return hits; }
}

// One bad interleaving (hits starts at 5):
//   Thread A: read 5
//   Thread B: read 5
//   Thread A: write 6
//   Thread B: write 6    -> two hits, but the counter only moved by one

class SafeHitCounter {
    private final AtomicInteger hits = new AtomicInteger();

    void hit() {
        hits.incrementAndGet();   // the read, add and write happen as one step
    }
}
