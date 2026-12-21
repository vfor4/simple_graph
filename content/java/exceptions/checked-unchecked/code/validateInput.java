// The caller broke the method's contract: a bug in the calling code, so unchecked.
class Order {
    private final List<Line> lines = new ArrayList<>();
    private Status status = Status.NEW;

    void addLine(Product product, int quantity) {
        Objects.requireNonNull(product, "product");      // null passed      -> NullPointerException
        if (quantity <= 0) {                             // wrong value      -> IllegalArgumentException
            throw new IllegalArgumentException("quantity must be > 0, was " + quantity);
        }
        if (status != Status.NEW) {                      // wrong moment     -> IllegalStateException
            throw new IllegalStateException("cannot add lines to a " + status + " order");
        }
        lines.add(new Line(product, quantity));
    }

    Line line(int index) {
        Objects.checkIndex(index, lines.size());         // out of range     -> IndexOutOfBoundsException
        return lines.get(index);
    }
}

// IllegalArgumentException: the argument is wrong whatever the state (quantity = -1).
// IllegalStateException:    the arguments are fine, the object is not (order already SHIPPED).
// No try/catch at each call site: fix the caller; one global handler logs it / returns 400 or 500.
order.addLine(book, 2);
