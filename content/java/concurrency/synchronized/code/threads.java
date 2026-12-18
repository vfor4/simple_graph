public static void main(String[] args) throws InterruptedException {
    Counter counter = new Counter();
    Runnable task = () -> {
        for (int i = 0; i < 10_000; i++) {
            counter.increment();
        }
    };

    Thread a = new Thread(task, "Thread A");
    Thread b = new Thread(task, "Thread B");
    a.start();
    b.start();
    a.join();
    b.join();

    System.out.println(counter.get()); // always 20000
}
