// Cache-aside (lazy loading): the application talks to both the cache and the database.
public Product getProduct(long id) {
    String key = "product:" + id;

    Product cached = redis.opsForValue().get(key);      // 1. try the cache
    if (cached != null) return cached;                  //    hit

    Product p = productRepository.findById(id)          // 2. miss: read the database
            .orElseThrow(NotFoundException::new);

    redis.opsForValue().set(key, p, Duration.ofMinutes(10));  // 3. fill the cache with a TTL
    return p;
}

// Writes go to the database first, then DELETE the cache entry (do not update it).
@Transactional
public void updatePrice(long id, BigDecimal price) {
    productRepository.updatePrice(id, price);
    // after commit, so a reader cannot re-cache the old row between delete and commit
    TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
        @Override public void afterCommit() { redis.delete("product:" + id); }
    });
}

// Spring's @Cacheable / @CacheEvict implement the same pattern declaratively.
