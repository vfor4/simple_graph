// spring.jpa.open-in-view=false
public List<String> itemNames(long orderId) {
    Order order = tx.execute(s -> orders.findById(orderId).orElseThrow());
    // the transaction and its EntityManager are closed here: order is detached
    return order.getItems().stream()        // LazyInitializationException
                .map(Item::getName)
                .toList();
}

// Fix: build the result inside the callback (or fetch the items eagerly)
public List<String> itemNamesFixed(long orderId) {
    return tx.execute(s -> orders.findById(orderId).orElseThrow()
            .getItems().stream().map(Item::getName).toList());
}
