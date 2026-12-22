public Receipt checkout(Cart cart) {
    Quote quote = pricingClient.quote(cart);        // slow HTTP call: no connection held

    Order order = tx.execute(s -> {                 // short transaction
        Order o = orders.save(Order.from(cart, quote));
        stock.reserve(cart.items());
        return o;
    });

    PaymentResult paid = paymentClient.charge(order);   // again outside

    tx.executeWithoutResult(s ->
        orders.findById(order.getId()).orElseThrow().markPaid(paid.reference()));
    return new Receipt(order.getId(), paid.reference());
}
