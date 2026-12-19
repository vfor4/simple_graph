class Account {
    private long balance = 100;

    // Broken: the check and the act are two separate steps
    boolean withdraw(long amount) {
        if (balance >= amount) {          // check: both threads see 100
            balance -= amount;            // act:   both withdraw 80
            return true;
        }
        return false;
    }
    // Result: balance is -60 (or 20, if one write is lost).
}

class SafeAccount {
    private long balance = 100;

    // Fixed: one lock covers the check and the act
    synchronized boolean withdraw(long amount) {
        if (balance >= amount) {
            balance -= amount;
            return true;
        }
        return false;
    }
}
