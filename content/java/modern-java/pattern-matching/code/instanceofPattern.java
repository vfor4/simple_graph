// Before Java 16: test, then cast, then use
if (obj instanceof String) {
    String s = (String) obj;
    System.out.println(s.length());
}

// Java 16: the test declares s, already cast
if (obj instanceof String s) {
    System.out.println(s.length());
}

// s is in scope on the right of &&, because it only runs when the test passed
if (obj instanceof String s && !s.isBlank()) { ... }

// A typical equals()
@Override
public boolean equals(Object o) {
    return o instanceof Point p && x == p.x && y == p.y;
}
