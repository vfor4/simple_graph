class PriceCache {
    private final ReentrantReadWriteLock rw = new ReentrantReadWriteLock();
    private final Map<String, BigDecimal> prices = new HashMap<>();

    BigDecimal get(String sku) {
        rw.readLock().lock();            // many readers at once
        try { return prices.get(sku); }
        finally { rw.readLock().unlock(); }
    }

    void refresh(Map<String, BigDecimal> latest) {
        rw.writeLock().lock();           // exclusive
        try { prices.clear(); prices.putAll(latest); }
        finally { rw.writeLock().unlock(); }
    }
}
