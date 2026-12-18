Thread t = new Thread(task);   // NEW
t.start();                     // RUNNABLE (running or ready to run)

// Inside the thread:
synchronized (lock) { }        // BLOCKED while waiting to enter the monitor
lock.wait();                   // WAITING until notify / notifyAll
Thread.sleep(100);             // TIMED_WAITING
otherThread.join();            // WAITING
LockSupport.park();            // WAITING (used by ReentrantLock and friends)

// After run() returns or throws: TERMINATED
t.getState();                  // Thread.State enum
