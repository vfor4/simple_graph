@Service
class OrderService {
    public void place(Order order) {
        tx.executeWithoutResult(s -> {               // outer scope: starts the transaction
            orders.save(order);
            inventory.tryReserve(order.item());      // returns normally...
        });                                          // ...but commit throws UnexpectedRollbackException
    }
}

@Service
class Inventory {
    public void tryReserve(Item item) {
        tx.executeWithoutResult(s -> {               // inner scope: REQUIRED joins it
            if (!available(item)) s.setRollbackOnly();   // marks the SHARED transaction
        });                                          // inner end: nothing is committed yet
    }
}

// One physical transaction, two logical scopes.
// Fix: a REQUIRES_NEW template for independent work,
// or return a result instead of calling setRollbackOnly().
