// Composition: wrap any Set and forward to it
class CountingSet<E> implements Set<E> {
    private final Set<E> delegate;
    private int addCount = 0;

    CountingSet(Set<E> delegate) { this.delegate = delegate; }

    @Override public boolean add(E e) {
        addCount++;
        return delegate.add(e);
    }

    @Override public boolean addAll(Collection<? extends E> c) {
        addCount += c.size();
        return delegate.addAll(c);  // delegate's internals cannot call back into us
    }

    int addCount() { return addCount; }

    // remaining Set methods simply forward:
    @Override public int size() { return delegate.size(); }
    @Override public boolean contains(Object o) { return delegate.contains(o); }
    // ...
}

new CountingSet<>(new HashSet<>());
new CountingSet<>(new TreeSet<>());     // works with any Set implementation
