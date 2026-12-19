// An event can be any object (since Spring 4.2); a record is ideal
public record OrderPlaced(long orderId, String email, BigDecimal total) { }

@Service
class OrderService {
    private final ApplicationEventPublisher events;

    OrderService(ApplicationEventPublisher events) { this.events = events; }

    void placeOrder(Order order) {
        save(order);
        events.publishEvent(new OrderPlaced(order.id(), order.email(), order.total()));
        // publishEvent BLOCKS until every synchronous listener has returned
    }
}

@Component
class OrderListeners {

    @EventListener                                       // type from the parameter
    @Order(1)                                            // runs before @Order(2)
    void sendConfirmation(OrderPlaced event) { mail.send(event.email()); }

    @EventListener(condition = "#event.total > 1000")    // SpEL filter
    @Order(2)
    void flagLargeOrder(OrderPlaced event) { review.flag(event.orderId()); }

    @EventListener
    LoyaltyPointsEarned addPoints(OrderPlaced event) {   // a returned object is
        return new LoyaltyPointsEarned(event.orderId()); // published as a new event
    }
}
