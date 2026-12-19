@Entity
public class Customer {
    @Id Long id;
    String name;
    @OneToMany(mappedBy = "customer") List<Order> orders;
}

@Entity
public class Order {
    @Id Long id;
    @ManyToOne(fetch = FetchType.LAZY) Customer customer;
}

@GetMapping("/customers/{id}")
public Customer get(@PathVariable Long id) { return repo.findById(id).orElseThrow(); }

// Possible results:
// - customer -> orders -> customer -> orders ... : "Infinite recursion (StackOverflowError)"
// - lazy proxy outside the session: LazyInitializationException, or
//   "No serializer found for class ...HibernateProxy" (the hibernateLazyInitializer field)
// - every column and relation becomes public API

// Fix: map to a DTO that contains exactly what the client needs
public record CustomerDto(Long id, String name, int orderCount) {}
