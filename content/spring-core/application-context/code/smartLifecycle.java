@Component
class QueueConsumer implements SmartLifecycle {
    private volatile boolean running;

    @Override public void start() {          // called during refresh (isAutoStartup = true)
        running = true;                      // after ALL singletons are created
        pollerThread.start();
    }

    @Override public void stop() {           // called on close, before destroy callbacks
        running = false;
        pollerThread.interrupt();
    }

    @Override public boolean isRunning() { return running; }

    @Override public int getPhase() {        // lowest phase starts first, stops last
        return Integer.MAX_VALUE - 100;      // start late: after the beans it uses
    }
}
