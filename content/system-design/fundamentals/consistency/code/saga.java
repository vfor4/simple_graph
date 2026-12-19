// A saga replaces one distributed transaction with a sequence of local transactions.
// Each step has a compensating action that undoes it if a later step fails.
public void placeOrder(OrderRequest req) {
    Order order = orders.create(req);                  // local tx 1: PENDING
    try {
        payments.charge(order.id(), req.amount());     // local tx 2 (payment service)
        try {
            inventory.reserve(order.id(), req.items()); // local tx 3 (inventory service)
        } catch (OutOfStockException e) {
            payments.refund(order.id());               // compensate tx 2
            throw e;
        }
        orders.markConfirmed(order.id());
    } catch (Exception e) {
        orders.markCancelled(order.id());              // compensate tx 1
    }
}
// Real sagas run each step from a message or a durable workflow, so they survive
// crashes, and every step and compensation is idempotent because it may be retried.
// Between steps, other transactions can see intermediate state (no isolation).
