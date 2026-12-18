// Thread 1 reads A, is paused. Thread 2 changes A -> B -> A.
// Thread 1's compareAndSet(A, C) succeeds, unaware anything changed.

AtomicStampedReference<Node> top = new AtomicStampedReference<>(nodeA, 0);

int[] stampHolder = new int[1];
Node seen = top.get(stampHolder);                 // value and stamp read together
int seenStamp = stampHolder[0];

// Succeeds only if both the reference AND the stamp are unchanged
boolean ok = top.compareAndSet(seen, newNode, seenStamp, seenStamp + 1);
