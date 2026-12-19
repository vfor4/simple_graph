// Spring Boot picks the first provider it finds (if you define no CacheManager):
//   Generic, JCache, Hazelcast, Infinispan, Couchbase, Redis, Caffeine, Cache2k, Simple

// Caffeine: in-process, with size limit and expiry
//   spring.cache.cache-names=products,prices
//   spring.cache.caffeine.spec=maximumSize=10000,expireAfterWrite=10m

// Redis: shared by all instances, with a time to live
//   spring.cache.type=redis
//   spring.cache.redis.time-to-live=10m

// Turn caching off, for example in a test:
//   spring.cache.type=none

// Customizing the auto-configured manager:
@Bean
CacheManagerCustomizer<ConcurrentMapCacheManager> noNulls() {
    return manager -> manager.setAllowNullValues(false);
}
