public class InsufficientFundsException extends RuntimeException {
    private final String accountId;
    private final Money requested;
    private final Money available;

    public InsufficientFundsException(String accountId, Money requested, Money available) {
        super("Account " + accountId + " has " + available + ", requested " + requested);
        this.accountId = accountId;
        this.requested = requested;
        this.available = available;
    }

    public String accountId() { return accountId; }
    public Money requested() { return requested; }
    public Money available() { return available; }
}
