@Service
class Inventory {
    @Transactional                        // REQUIRED: joins the caller's transaction
    public void reserve(Item item) {
        throw new OutOfStockException();  // marks the SHARED transaction rollback-only
    }
}

@Service
class OrderService {
    @Transactional
    public void place(Order order) {
        orders.save(order);
        try {
            inventory.reserve(order.item());
        } catch (OutOfStockException e) {
            // swallowed: we want to place the order anyway...
        }
    }   // ...but on commit: UnexpectedRollbackException:
        // "Transaction rolled back because it has been marked as rollback-only"
}

// Fixes: let the exception propagate and handle it outside the transaction,
// make reserve() REQUIRES_NEW (its own transaction), or NESTED (a savepoint, JDBC only),
// or check stock first instead of using an exception for control flow.
