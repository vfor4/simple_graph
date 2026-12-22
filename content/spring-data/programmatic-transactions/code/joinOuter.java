@Service
class OrderService {
    @Transactional                                   // outer transaction
    public void place(Order order) {
        orders.save(order);
        inventory.tryReserve(order.item());          // returns normally...
    }   // ...but commit throws UnexpectedRollbackException
}

@Service
class Inventory {
    private final TransactionTemplate tx;            // default: PROPAGATION_REQUIRED

    public void tryReserve(Item item) {
        tx.executeWithoutResult(s -> {               // joins the outer transaction
            if (!available(item)) s.setRollbackOnly();   // marks the SHARED transaction
        });
    }
}

// Fix: use a REQUIRES_NEW template for independent work,
// or report the failure with a return value instead of setRollbackOnly().
