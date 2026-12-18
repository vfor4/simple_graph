record Money(long amount, String currency) { }

new Money(5, "EUR").equals(new Money(5, "EUR"));   // true
new Money(5, "EUR").hashCode() == new Money(5, "EUR").hashCode();   // true

// Generated from all components. Array components compare by reference,
// so a record holding an array usually needs its own equals and hashCode.
