interface PricingPolicy {
    Money price(Order order);
}

class CheckoutService {
    private final PricingPolicy pricing;           // has-a, not is-a
    private final PaymentGateway gateway;

    CheckoutService(PricingPolicy pricing, PaymentGateway gateway) {
        this.pricing = pricing;
        this.gateway = gateway;
    }

    Receipt checkout(Order order) {
        return gateway.charge(pricing.price(order));
    }
}

// Behavior is chosen by wiring, and can be swapped in tests:
new CheckoutService(new BlackFridayPricing(), new StripeGateway());
new CheckoutService(order -> Money.ZERO, new FakeGateway());
