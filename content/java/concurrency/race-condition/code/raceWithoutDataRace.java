class Range {
    // Each field is atomic, so there is no data race...
    private final AtomicInteger lower = new AtomicInteger(0);
    private final AtomicInteger upper = new AtomicInteger(10);

    // ...but the invariant lower <= upper spans both fields.
    void setLower(int value) {
        if (value > upper.get()) throw new IllegalArgumentException();
        lower.set(value);
    }

    void setUpper(int value) {
        if (value < lower.get()) throw new IllegalArgumentException();
        upper.set(value);
    }
}

// Start (0, 10). Thread A: setLower(5), thread B: setUpper(4).
// A checks 5 <= 10, B checks 4 >= 0, both pass, both write.
// Result (5, 4): the invariant is broken without a single data race.
// Fix: guard both fields with one lock, or keep them in one
// immutable object updated through AtomicReference.compareAndSet.
