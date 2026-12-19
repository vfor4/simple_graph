@Service   // one instance shared by every request thread
class PriceService {
    private BigDecimal total = BigDecimal.ZERO;   // shared mutable state: race condition

    BigDecimal sum(List<BigDecimal> prices) {
        total = BigDecimal.ZERO;                  // another thread can reset it here...
        for (BigDecimal p : prices) total = total.add(p);
        return total;                             // ...and this returns a mixed result
    }
}

@Service
class SafePriceService {
    BigDecimal sum(List<BigDecimal> prices) {     // state lives on the stack, per call
        return prices.stream().reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
