class Rectangle {
    protected int width, height;
    void setWidth(int w)  { width = w; }
    void setHeight(int h) { height = h; }
    int area() { return width * height; }
}

class Square extends Rectangle {
    @Override void setWidth(int w)  { width = height = w; }   // keeps the sides equal...
    @Override void setHeight(int h) { width = height = h; }   // ...but breaks Rectangle's contract
}

// Written against Rectangle: "setting the height does not change the width"
static void resize(Rectangle r) {
    r.setWidth(5);
    r.setHeight(4);
    if (r.area() != 20) throw new AssertionError("area is " + r.area());
}

resize(new Rectangle());   // OK
resize(new Square());      // AssertionError: area is 16
