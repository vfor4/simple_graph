// Thread 1: transfer(a, b)      Thread 2: transfer(b, a)
void transfer(Account from, Account to, long amount) {
    synchronized (from) {            // T1 holds a, T2 holds b
        synchronized (to) {          // T1 waits for b, T2 waits for a: deadlock
            from.debit(amount);
            to.credit(amount);
        }
    }
}

// Fix: always lock in a global order, e.g. by id
void safeTransfer(Account from, Account to, long amount) {
    Account first = from.id() < to.id() ? from : to;
    Account second = first == from ? to : from;
    synchronized (first) {
        synchronized (second) {
            from.debit(amount);
            to.credit(amount);
        }
    }
}
