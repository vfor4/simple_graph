// library.jar, version 1
public class Limits {
    public static final int MAX = 10;               // compile-time constant
    public static final Integer MAX_BOXED = 10;     // not a constant variable
}

// app.jar, compiled against version 1
int a = Limits.MAX;        // compiled as the literal 10
Integer b = Limits.MAX_BOXED;   // read from the field at runtime

// library.jar version 2 changes both to 20, app.jar is NOT recompiled:
// a is still 10, b is 20
