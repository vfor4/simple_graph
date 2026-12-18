// Interface for clients, abstract class to make implementing it easy
public interface Shape {
    double area();
    double perimeter();
}

public abstract class AbstractShape implements Shape {
    @Override
    public String toString() {                   // Object methods cannot be defaults
        return getClass().getSimpleName() + "[area=" + area() + "]";
    }
}

public final class Circle extends AbstractShape {
    private final double r;
    public Circle(double r) { this.r = r; }
    public double area() { return Math.PI * r * r; }
    public double perimeter() { return 2 * Math.PI * r; }
}
