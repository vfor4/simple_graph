public class BankAccount {
    private long balance;                       // state is hidden

    public void withdraw(long amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
        if (amount > balance) throw new IllegalStateException("insufficient funds");
        balance -= amount;                      // invariant: balance >= 0
    }

    public long balance() { return balance; }   // read access only
}
