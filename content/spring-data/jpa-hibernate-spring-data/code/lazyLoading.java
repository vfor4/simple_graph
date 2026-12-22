@Entity
class Order {
    @ManyToOne(fetch = FetchType.LAZY) Customer customer;   // proxy
    @OneToMany(mappedBy = "order") List<Item> items;          // LAZY by default
}

public int itemCount(long id) {          // no @Transactional
    Order o = orders.findById(id).orElseThrow();   // its own transaction, now closed
    return o.getItems().size();          // LazyInitializationException ...
}

// ... unless spring.jpa.open-in-view=true (Spring Boot's default, with a warning):
// then the EntityManager stays open for the whole web request, and this
// silently runs extra SELECTs from the controller or the JSON serializer.

// Explicit: fetch what you need in one query
@Query("select o from Order o join fetch o.items where o.id = :id")
Optional<Order> findWithItems(long id);
