Thread worker = new Thread(() -> {
    while (!Thread.currentThread().isInterrupted()) {   // cooperative check
        try {
            processNextItem();
            Thread.sleep(500);                            // throws if interrupted
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();           // restore the flag
            break;                                        // and stop
        }
    }
    cleanUp();
});
worker.start();
// ...
worker.interrupt();    // a request, not a kill
