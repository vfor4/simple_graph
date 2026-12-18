class Worker implements Runnable {
    private volatile boolean running = true;   // without volatile, the loop may never stop

    @Override
    public void run() {
        while (running) {
            doWork();
        }
    }

    public void stop() {
        running = false;                       // visible to the worker's next read
    }
}
