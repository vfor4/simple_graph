@Transactional
public void pay(long id) {
    Order order = orders.findById(id).orElseThrow();  // SELECT; Hibernate keeps a snapshot
    order.setStatus("PAID");                          // only changes the Java object
    // no save() needed
}   // commit -> flush: compare with snapshot -> UPDATE orders set status='PAID' ...

@Transactional
public void create(Order order) {
    orders.save(order);            // often no INSERT yet
    log.info("saved");             // still nothing in the database
}   // INSERT happens here; a unique constraint violation is thrown HERE,
    // from the commit, not from save()

// Need the error (or the SQL) at a precise point? orders.saveAndFlush(order)
