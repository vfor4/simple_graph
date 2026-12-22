interface OrderRepository extends JpaRepository<Order, Long> {
    @Modifying
    @Query("update Order o set o.status = 'EXPIRED' where o.createdAt < :limit")
    int expireOlderThan(Instant limit);
}

@Transactional
public void expire() {
    Order o = orders.findById(1L).orElseThrow();   // status NEW, now managed
    orders.expireOlderThan(Instant.now());          // SQL straight to the database
    System.out.println(o.getStatus());              // still "NEW": stale object
}

// Bulk JPQL bypasses the persistence context: no dirty checking, no
// cascades, no lifecycle callbacks, no @Version increment.
// Fix: @Modifying(clearAutomatically = true, flushAutomatically = true)
