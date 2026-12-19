@Service
class PriceService {

    // Default key (SimpleKeyGenerator):
    //   no params -> SimpleKey.EMPTY, one param -> that param,
    //   several   -> SimpleKey(all params)
    @Cacheable("prices")
    public Price price(String sku, String currency) { ... }

    // Explicit key: only the sku matters, the flag must not split the cache
    @Cacheable(cacheNames = "prices", key = "#sku")
    public Price price(String sku, boolean includeDebugInfo) { ... }

    // condition: checked BEFORE the call - cache only short queries
    @Cacheable(cacheNames = "search", condition = "#query.length() < 30")
    public List<Product> search(String query) { ... }

    // unless: checked AFTER the call - do not cache empty results
    @Cacheable(cacheNames = "search", unless = "#result.isEmpty()")
    public List<Product> popular(String category) { ... }

    // sync: only one thread computes a missing value, others wait for it
    @Cacheable(cacheNames = "rates", sync = true)
    public ExchangeRate rate(String pair) { return slowRemoteCall(pair); }
}
// #sku needs the -parameters compiler flag (Spring Boot builds set it);
// otherwise use #p0 / #a0. #root.methodName, #root.args are also available.
