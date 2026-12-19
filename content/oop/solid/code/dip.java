// Before: business policy depends directly on a storage detail
class LegacyOrderService {
    private final MySqlOrderDao dao = new MySqlOrderDao();   // hard-wired, untestable
    void place(Order order) { dao.insert(order); }
}

// After: the policy owns the abstraction, the detail implements it
interface OrderRepository {          // declared next to OrderService, in its terms
    void save(Order order);
}

class OrderService {
    private final OrderRepository orders;

    OrderService(OrderRepository orders) {   // dependency injection through the constructor
        this.orders = orders;
    }

    void place(Order order) {
        // business rules...
        orders.save(order);
    }
}

class JdbcOrderRepository implements OrderRepository {
    public void save(Order order) { /* SQL */ }
}

// Production: new OrderService(new JdbcOrderRepository(dataSource))
// Test:       new OrderService(new InMemoryOrderRepository())
