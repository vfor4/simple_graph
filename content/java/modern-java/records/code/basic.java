public record Money(BigDecimal amount, String currency) { }

// The compiler generates:
//   private final fields amount and currency
//   a canonical constructor Money(BigDecimal amount, String currency)
//   accessors amount() and currency()      (not getAmount())
//   equals, hashCode and toString from all components

Money m = new Money(new BigDecimal("9.99"), "EUR");
m.amount();          // 9.99
m.toString();        // Money[amount=9.99, currency=EUR]
