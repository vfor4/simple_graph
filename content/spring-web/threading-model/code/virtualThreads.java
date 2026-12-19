// Spring Boot 3.2+, Java 21+
spring.threads.virtual.enabled=true
// Tomcat runs each request on a new virtual thread; @Async, @Scheduled and others use them too

// Blocking code stays the same and becomes cheap:
@GetMapping("/orders/{id}")
public OrderView get(@PathVariable long id) {
    Order o = repo.findById(id).orElseThrow();        // blocks: the virtual thread unmounts,
    Customer c = customerClient.get(o.customerId());  // the carrier thread serves others
    return new OrderView(o, c);
}

// What does NOT change:
// - the DB pool (Hikari, default 10) still limits concurrent queries -> requests now wait there
// - downstream services still have their limits -> add your own (e.g. a Semaphore)
// - CPU-bound work gets no faster
//
// Watch out:
// - before Java 24, blocking inside synchronized PINS the carrier thread (JEP 491 fixed it)
// - don't pool virtual threads; don't cache expensive objects in ThreadLocals per thread
