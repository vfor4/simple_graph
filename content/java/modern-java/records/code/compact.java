public record Range(int from, int to) {
    public Range {                                   // compact canonical constructor
        if (from > to) {
            throw new IllegalArgumentException(from + " > " + to);
        }
        // fields are assigned automatically after this block
    }

    public Range(int to) {                           // extra constructor must delegate
        this(0, to);
    }

    public int length() { return to - from; }        // normal methods are allowed

    public static Range empty() { return new Range(0, 0); }   // static factory
}
