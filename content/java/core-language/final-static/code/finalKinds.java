public final class Order {                 // final class: cannot be extended
    private static final int MAX_ITEMS = 50;   // constant shared by all instances
    private final List<Item> items = new ArrayList<>();   // final reference

    public final void add(Item item) {     // final method: cannot be overridden
        if (items.size() >= MAX_ITEMS) throw new IllegalStateException();
        items.add(item);                   // allowed: the list itself is mutable
        // items = new ArrayList<>();      // compile error: reference is final
    }
}
