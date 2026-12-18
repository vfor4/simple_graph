// Counts how many elements were ever added
class CountingSet<E> extends HashSet<E> {
    private int addCount = 0;

    @Override public boolean add(E e) {
        addCount++;
        return super.add(e);
    }

    @Override public boolean addAll(Collection<? extends E> c) {
        addCount += c.size();
        return super.addAll(c);     // HashSet.addAll (from AbstractCollection) calls add()
    }

    int addCount() { return addCount; }
}

CountingSet<String> s = new CountingSet<>();
s.addAll(List.of("a", "b", "c"));
s.addCount();   // 6, not 3: each element was counted twice
