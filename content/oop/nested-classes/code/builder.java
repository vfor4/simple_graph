public final class Pizza {
    private final String size;
    private final List<String> toppings;

    private Pizza(Builder b) {          // can read the Builder's private fields: same top-level class
        this.size = b.size;
        this.toppings = List.copyOf(b.toppings);
    }

    public static Builder builder(String size) { return new Builder(size); }

    // Static: a Builder exists before any Pizza does, so it cannot need one
    public static final class Builder {
        private final String size;
        private final List<String> toppings = new ArrayList<>();

        private Builder(String size) { this.size = size; }

        public Builder topping(String topping) { toppings.add(topping); return this; }
        public Pizza build() { return new Pizza(this); }
    }
}

Pizza pizza = Pizza.builder("large").topping("cheese").topping("olives").build();
