class Point {
    final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    public boolean equals(Point other) {        // overload: parameter is not Object
        return other != null && x == other.x && y == other.y;
    }
    @Override public int hashCode() { return 31 * x + y; }
}

Set<Point> set = new HashSet<>();
set.add(new Point(1, 2));
set.contains(new Point(1, 2));   // false: HashSet calls equals(Object), which
                                 // is still Object's identity comparison
// Adding @Override to equals(Point) would be a compile error and reveal the bug.
