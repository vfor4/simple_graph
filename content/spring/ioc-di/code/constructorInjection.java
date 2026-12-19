@Service
public class OrderService {
    private final OrderRepository orders;      // final: set once, never null
    private final PaymentClient payments;

    // Only one constructor, so @Autowired is not needed
    public OrderService(OrderRepository orders, PaymentClient payments) {
        this.orders = orders;
        this.payments = payments;
    }
}

// In a unit test: no container, no reflection
OrderService service = new OrderService(new InMemoryOrderRepository(), new FakePaymentClient());

// Field injection, for comparison: hidden dependencies, cannot be final,
// and a test must use reflection or start Spring to fill them in
@Service
public class LegacyOrderService {
    @Autowired private OrderRepository orders;
    @Autowired private PaymentClient payments;
}
