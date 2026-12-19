// Pattern matching for switch (Java 21)
String describe(Object value) {
    return switch (value) {
        case null                    -> "nothing";
        case Integer i when i < 0    -> "negative int " + i;    // guard
        case Integer i               -> "int " + i;
        case Long l                  -> "long " + l;
        case String s when s.isEmpty() -> "empty string";
        case String s                -> "string " + s;
        case int[] arr               -> "int array of " + arr.length;
        default                      -> "other: " + value.getClass().getSimpleName();
    };
}
// Cases are tried top to bottom; the first one that matches wins.
