// Simplified from ArrayList
protected transient int modCount = 0;       // bumped on every structural change

private class Itr implements Iterator<E> {
    int expectedModCount = modCount;        // remembered when the iterator is created

    public E next() {
        checkForComodification();
        // ...
    }

    final void checkForComodification() {
        if (modCount != expectedModCount)
            throw new ConcurrentModificationException();
    }
}
