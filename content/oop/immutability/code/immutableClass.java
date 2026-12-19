public final class Money {                  // cannot be subclassed
    private final long cents;               // private and final
    private final Currency currency;        // java.util.Currency is itself immutable

    public Money(long cents, Currency currency) {
        this.cents = cents;
        this.currency = Objects.requireNonNull(currency);
    }

    // No setters: an operation returns a new object
    public Money plus(Money other) {
        if (!currency.equals(other.currency)) throw new IllegalArgumentException("currency mismatch");
        return new Money(Math.addExact(cents, other.cents), currency);
    }

    public long cents() { return cents; }
    public Currency currency() { return currency; }

    @Override public boolean equals(Object o) {
        return o instanceof Money m && cents == m.cents && currency.equals(m.currency);
    }
    @Override public int hashCode() { return Objects.hash(cents, currency); }   // never changes
}

Money price = new Money(1_000, Currency.getInstance("USD"));
Money total = price.plus(price);   // price is still 1000
