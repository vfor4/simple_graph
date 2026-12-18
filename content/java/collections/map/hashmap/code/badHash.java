record Point(int x, int y) {
    @Override
    public int hashCode() {
        return 42;                 // legal, but every key lands in one bucket
    }
}
// Lookups degrade from O(1) to a tree search (Comparable keys)
// or a linear scan; equals() still decides equality.
