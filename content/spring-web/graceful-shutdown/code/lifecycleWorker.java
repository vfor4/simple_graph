// A queue poller that stops taking new messages on shutdown and finishes the current one.
// SmartLifecycle: start() runs after all beans exist, stop() before any bean is destroyed.
@Component
class OrderPoller implements SmartLifecycle {
    private final ExecutorService loop = Executors.newSingleThreadExecutor();
    private volatile boolean running;

    @Override
    public void start() {
        running = true;
        loop.submit(() -> {
            while (running) {
                Message m = queue.receive(Duration.ofSeconds(1));  // short wait: sees running = false soon
                if (m == null) continue;
                handle(m);
                queue.ack(m);                                      // ack only after the work is done
            }
        });
    }

    @Override
    public void stop() {
        running = false;                                // take no new messages
        loop.shutdown();
        awaitQuietly(loop, Duration.ofSeconds(20));     // let the current message finish
    }

    @Override
    public boolean isRunning() { return running; }
}
