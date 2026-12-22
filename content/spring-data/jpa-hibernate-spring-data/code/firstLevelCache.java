@Transactional
public void demo() {
    Order a = orders.findById(1L).orElseThrow();   // SELECT
    Order b = orders.findById(1L).orElseThrow();   // no SQL: from the persistence context
    System.out.println(a == b);                    // true: one instance per row

    a.setStatus("PAID");
    List<Order> paid = orders.findByStatus("PAID");
    // AUTO flush: the pending UPDATE is sent first, so the query sees it.
    // The query always runs SQL, but rows already in the context are NOT
    // refreshed: you get the existing instances back.
}

// Without a surrounding transaction each repository call has its own
// persistence context: a == b would be false and there would be two SELECTs.
