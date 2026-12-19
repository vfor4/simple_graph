@Configuration
@EnableCaching                         // turns on the caching proxy
class CacheConfig { }

@Service
class ProductService {

    @Cacheable("products")             // 1st call: runs the method, stores the result
    public Product find(long id) {     // later calls with the same id: returned from
        return repository.load(id);    // the cache, the method body does NOT run
    }
}

// Spring Boot: with @EnableCaching and no cache library, a simple in-memory
// ConcurrentHashMap provider is used: no expiry, no size limit.
// Add Caffeine or Redis to the classpath to get a real one.
