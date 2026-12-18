// Wrong: every call creates a new lock, so nothing is protected
public void increment() {
    synchronized (new Object()) {
        count++;
    }
}

// Right: one shared lock for the shared field
private final Object lock = new Object();

public void increment() {
    synchronized (lock) {
        count++;
    }
}
