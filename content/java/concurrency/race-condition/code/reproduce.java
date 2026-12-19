@Test
void hitCounterLosesNoUpdates() throws Exception {
    int threads = 8, perThread = 100_000;
    HitCounter counter = new HitCounter();
    ExecutorService pool = Executors.newFixedThreadPool(threads);
    CountDownLatch start = new CountDownLatch(1);

    List<Future<?>> done = new ArrayList<>();
    for (int t = 0; t < threads; t++) {
        done.add(pool.submit(() -> {
            start.await();                      // all threads begin together
            for (int i = 0; i < perThread; i++) counter.hit();
            return null;
        }));
    }
    start.countDown();
    for (Future<?> f : done) f.get();           // rethrows worker exceptions
    pool.shutdown();

    assertEquals(threads * perThread, counter.get());
}
// With the broken HitCounter this usually fails, with a different
// total on each run. A pass does not prove the code is race-free.
