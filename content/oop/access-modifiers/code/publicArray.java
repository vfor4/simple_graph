// Wrong: final freezes the reference, not the array's elements
class Codes {
    public static final String[] VALUES = { "A", "B" };
}

Codes.VALUES[0] = "hacked";   // any code anywhere can do this

// Fix (Effective Java, Item 15): keep the array private, expose an unmodifiable list...
class SafeCodes {
    private static final String[] PRIVATE_VALUES = { "A", "B" };
    public static final List<String> VALUES = List.of(PRIVATE_VALUES);   // List.of copies the array

    // ...or return a fresh copy every time
    public static String[] values() { return PRIVATE_VALUES.clone(); }
}
