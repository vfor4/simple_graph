final class Listener {
    private final int threshold;

    Listener(EventBus bus) {
        bus.register(this);      // `this` escapes: another thread may call onEvent now...
        this.threshold = 10;     // ...and see threshold == 0, before it is assigned
    }

    void onEvent(int value) { if (value > threshold) { /* ... */ } }
}

// Fix: finish construction first, then publish
final class SafeListener {
    private final int threshold;

    private SafeListener() { this.threshold = 10; }

    static SafeListener register(EventBus bus) {
        SafeListener listener = new SafeListener();
        bus.register(listener);  // published only after the constructor has finished
        return listener;
    }
}
