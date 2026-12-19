@Service
@CacheConfig(cacheNames = "products")       // shared settings for the class
class ProductService {

    @Cacheable
    public Product find(long id) { ... }

    @CachePut(key = "#result.id")           // ALWAYS runs, then stores the result,
    public Product update(Product product) {// so readers see the new version
        return repository.save(product);
    }

    @CacheEvict(key = "#id")                // removes one entry after the method
    public void delete(long id) { repository.deleteById(id); }
                                            // if delete() throws, nothing is evicted
                                            // (beforeInvocation = true changes that)

    @CacheEvict(allEntries = true)          // clears the whole cache
    public void reloadCatalog() { ... }

    @Caching(evict = {                      // several operations on one method
        @CacheEvict(cacheNames = "products", key = "#product.id"),
        @CacheEvict(cacheNames = "productLists", allEntries = true) })
    public void archive(Product product) { ... }
}
// Do not put @Cacheable and @CachePut on the same method: they contradict each other.
