interface OrderRepository extends JpaRepository<Order, Long> {
    // parsed when the application STARTS: a typo fails startup, not the call
    List<Order> findByStatusAndTotalGreaterThan(String status, BigDecimal min);
    // -> select o from Order o where o.status = ?1 and o.total > ?2

    List<Order> findByCustomerName(String name);   // property path: o.customer.name (join)

    @Transactional                                 // needed: it removes entities
    long deleteByStatus(String status);
    // NOT one "delete ... where": it SELECTs the matching orders, then calls
    // entityManager.remove() for each (cascades and callbacks run, N deletes)
}
