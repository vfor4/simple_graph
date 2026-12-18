sealed interface Shape permits Circle, Rect { }
record Circle(double r) implements Shape { }
record Rect(double w, double h) implements Shape { }

static double area(Shape s) {
    return switch (s) {                               // Java 21: record patterns
        case Circle(double r)         -> Math.PI * r * r;
        case Rect(double w, double h) -> w * h;
    };                                                // exhaustive: no default needed
}
