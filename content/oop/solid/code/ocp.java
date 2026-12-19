// Before: every new payment type means editing this method
long feeCents(String type, long amountCents) {
    switch (type) {
        case "card":   return amountCents * 29 / 1000;
        case "wallet": return amountCents * 15 / 1000;
        default: throw new IllegalArgumentException(type);
    }
}

// After: a new payment type is a new class; Checkout is never edited
interface PaymentMethod {
    long feeCents(long amountCents);
}

class Card implements PaymentMethod {
    public long feeCents(long amountCents) { return amountCents * 29 / 1000; }
}

class Wallet implements PaymentMethod {
    public long feeCents(long amountCents) { return amountCents * 15 / 1000; }
}

class Checkout {
    long totalCents(long amountCents, PaymentMethod method) {
        return amountCents + method.feeCents(amountCents);   // dynamic dispatch picks the rule
    }
}
