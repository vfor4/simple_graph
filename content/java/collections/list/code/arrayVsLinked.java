List<Integer> array = new ArrayList<>();    // backed by Object[]; grows by about 50%
List<Integer> linked = new LinkedList<>();  // doubly linked nodes

array.get(500_000);      // O(1): index straight into the array
linked.get(500_000);     // O(n): walks from the nearer end

array.add(x);            // amortized O(1) at the end
array.add(0, x);         // O(n): shifts every element (System.arraycopy)
linked.addFirst(x);      // O(1)

// For a queue or stack, prefer ArrayDeque over LinkedList:
Deque<Task> queue = new ArrayDeque<>();
