@Service
public class OrderService {
    private final TransactionTemplate tx;   // auto-configured by Spring Boot
    private final OrderRepository orders;   // constructor-injected

    public Long place(Order order) {
        validate(order);                         // outside the transaction
        Long id = tx.execute(status -> {         // begin
            Order saved = orders.save(order);
            stock.decrement(order.item());
            return saved.getId();
        });                                      // commit (or rollback on exception)
        mailer.sendConfirmation(id);             // after commit
        return id;
    }

    public void cancel(long id) {
        tx.executeWithoutResult(status -> {      // no return value
            Order o = orders.findById(id).orElseThrow();
            if (o.isShipped()) {
                status.setRollbackOnly();        // roll back without throwing
                return;
            }
            o.cancel();                          // dirty checking: flushed on commit
        });
    }
}
