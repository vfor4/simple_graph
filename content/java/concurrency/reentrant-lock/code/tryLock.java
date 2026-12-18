boolean transfer(Account from, Account to, long amount) throws InterruptedException {
    if (from.lock.tryLock(100, TimeUnit.MILLISECONDS)) {
        try {
            if (to.lock.tryLock(100, TimeUnit.MILLISECONDS)) {
                try {
                    from.debit(amount);
                    to.credit(amount);
                    return true;
                } finally {
                    to.lock.unlock();
                }
            }
        } finally {
            from.lock.unlock();
        }
    }
    return false;               // could not get both locks: retry later, no deadlock
}
