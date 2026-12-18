class BoundedBuffer<T> {
    private final Deque<T> items = new ArrayDeque<>();
    private final int capacity;

    BoundedBuffer(int capacity) { this.capacity = capacity; }

    synchronized void put(T item) throws InterruptedException {
        while (items.size() == capacity) {   // while, not if: spurious wakeups
            wait();                          // releases the monitor while waiting
        }
        items.addLast(item);
        notifyAll();                         // wake consumers
    }

    synchronized T take() throws InterruptedException {
        while (items.isEmpty()) {
            wait();
        }
        T item = items.removeFirst();
        notifyAll();                         // wake producers
        return item;
    }
}
