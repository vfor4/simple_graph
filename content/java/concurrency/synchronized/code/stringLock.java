// Wrong: "LOCK" is interned and shared with any other code using it
synchronized ("LOCK") {
    count++;
}

// Right: a lock no other code can reach
private final Object lock = new Object();

synchronized (lock) {
    count++;
}
