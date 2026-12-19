@Service
public class PricingService {
    private final TaxTable taxes;

    public PricingService(TaxTable taxes) { this.taxes = taxes; }

    @Timed public BigDecimal price(Item item)        { return taxes.apply(item); }  // advised
    @Timed public final BigDecimal base(Item item)   { return taxes.base(item); }   // not advised!
    @Timed private BigDecimal discount(Item item)    { /* ... */ }                  // not advised
}

// A CGLIB proxy is a subclass. It cannot override final or private methods, so:
// - the advice silently does not run for them, and
// - a final method called on the proxy runs on the proxy object itself, whose fields
//   were never initialized: taxes is null here, so base(item) throws NullPointerException.
//   (In our test, a final method returning a field returned null instead of its value.)
