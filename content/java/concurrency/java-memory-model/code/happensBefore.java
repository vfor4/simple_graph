// Rules that create happens-before edges (JLS 17.4.5):
//
// 1. Program order:   each action in a thread hb every later action in that thread
// 2. Monitor lock:    unlock of a monitor hb every later lock of the same monitor
// 3. Volatile:        write of a volatile field hb every later read of that field
// 4. Thread start:    t.start() hb every action in t
// 5. Thread join:     every action in t hb another thread's successful return from t.join()
// 6. Transitivity:    a hb b and b hb c  =>  a hb c
// java.util.concurrent adds more, e.g. putting into a BlockingQueue hb taking it out,
// and submitting a task to an executor hb the task running.

class Publisher {
    private Config config;                      // plain field
    private final Object lock = new Object();

    void publish(Config c) {
        synchronized (lock) { config = c; }     // unlock: release
    }

    Config read() {
        synchronized (lock) { return config; }  // lock: acquire, sees the write
    }
}
