// application.properties
//   shop.name=Garden Shop
//   shop.tax-rate=0.08
//   shop.countries=VN,US,DE

@Service
class PricingService {
    PricingService(
        @Value("${shop.name}") String name,                 // placeholder: a property
        @Value("${shop.tax-rate:0.1}") BigDecimal taxRate,  // default after the colon
        @Value("${shop.countries}") List<String> countries, // comma-separated -> list
        @Value("${shop.discount:}") String discount,        // empty default, not missing
        @Value("#{${shop.tax-rate} * 100}") int percent,    // SpEL computed at runtime
        @Value("#{systemProperties['user.region']}") String region // SpEL over beans/props
    ) { ... }
}

// ${...} reads the Environment; #{...} evaluates a SpEL expression.
// They can be combined: the placeholder is resolved first, then SpEL runs.
