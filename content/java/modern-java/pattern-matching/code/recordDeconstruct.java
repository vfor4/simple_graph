sealed interface Shape permits Circle, Rect, Group {}
record Point(double x, double y) {}
record Circle(Point center, double radius) implements Shape {}
record Rect(Point topLeft, Point bottomRight) implements Shape {}
record Group(List<Shape> shapes) implements Shape {}

double area(Shape shape) {
    return switch (shape) {
        case Circle(_, double r) -> Math.PI * r * r;           // _ ignores a component (Java 22)
        case Rect(Point(var x1, var y1), Point(var x2, var y2)) // nested record patterns
            -> Math.abs(x2 - x1) * Math.abs(y2 - y1);
        case Group(var shapes) -> shapes.stream().mapToDouble(this::area).sum();
    };
    // No default: Shape is sealed and every permitted type is covered.
    // Add a Triangle and this switch stops compiling until it handles it.
}
