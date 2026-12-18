private final ReentrantLock lock = new ReentrantLock();
private int balance;

void deposit(int amount) {
    lock.lock();                // outside try: if lock() fails, nothing to unlock
    try {
        balance += amount;
    } finally {
        lock.unlock();          // always release, even on exceptions
    }
}
