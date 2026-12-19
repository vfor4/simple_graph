@Service
class CatalogService {

    public Page catalog() {
        return new Page(find(1), find(2));   // through "this": cache is NOT used
    }

    @Cacheable("products")
    public Product find(long id) { ... }

    @Cacheable("categories")
    private List<Category> categories() { ... }   // non-public in proxy mode:
}                                                 // silently ignored, no error

// An in-memory cache returns the SAME object every time:
Product p = productService.find(1);
p.setPrice(BigDecimal.ZERO);        // changes the cached object for every caller!
// Cache immutable objects (records, DTOs) rather than mutable entities.

// Local caches on several instances:
//   instance A updates product 1 and evicts it from ITS cache;
//   instance B keeps serving the old product until its entry expires.
// Use a shared cache (Redis) or short TTLs when data changes.
