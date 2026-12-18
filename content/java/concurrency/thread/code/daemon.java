Thread heartbeat = new Thread(() -> {
    while (true) { sendHeartbeat(); sleepQuietly(1000); }
});
heartbeat.setDaemon(true);     // must be set before start()
heartbeat.start();
// The JVM exits when only daemon threads remain;
// daemon threads are stopped abruptly, without running finally blocks.
