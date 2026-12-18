// 1. Pass a Runnable (preferred over extending Thread)
Thread t1 = new Thread(() -> System.out.println("work"), "worker-1");
t1.start();                 // start() creates a new thread; run() would not

// 2. Builder API (Java 21)
Thread t2 = Thread.ofPlatform().name("io-", 0).start(() -> download());
Thread v  = Thread.ofVirtual().start(() -> handleRequest());   // virtual thread

// 3. Wait for completion
t1.join();                  // blocks until t1 terminates

// In real code, prefer an ExecutorService over creating threads by hand.
