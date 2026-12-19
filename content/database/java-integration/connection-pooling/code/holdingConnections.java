// The pool size bounds concurrency of everything that holds a connection.
// A connection is held for the WHOLE @Transactional method, not just during SQL.

@Transactional
public Receipt checkout(Cart cart) {
    Order order = orders.save(Order.from(cart));          // connection taken here
    PaymentResult r = paymentClient.charge(cart.total()); // 2 s HTTP call: connection idle but held
    order.markPaid(r);
    return receiptService.render(order);                   // PDF generation: still held
}
// 10 connections / 2.5 s per request = 4 checkouts per second for the WHOLE service

// Better: keep transactions around database work only
public Receipt checkout(Cart cart) {
    Order order = orderService.createPending(cart);       // short transaction
    PaymentResult r = paymentClient.charge(cart.total()); // no connection held
    orderService.markPaid(order.getId(), r);              // short transaction
    return receiptService.render(order);
}

// Also: spring.jpa.open-in-view=true (Boot default, with a warning) keeps a connection
// for the whole web request once lazy loading touches it. Set it to false.
