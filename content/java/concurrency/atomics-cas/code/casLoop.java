private final AtomicInteger max = new AtomicInteger(Integer.MIN_VALUE);

// Manual CAS loop: read, compute, try to publish, retry if someone else won
void recordMax(int value) {
    int current;
    do {
        current = max.get();
        if (value <= current) return;                 // nothing to do
    } while (!max.compareAndSet(current, value));
}

// Same thing with the Java 8 helper (the function may run more than once)
void recordMax2(int value) {
    max.accumulateAndGet(value, Math::max);
}
