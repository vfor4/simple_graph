int x = 0, y = 0;     // shared plain fields
int r1, r2;

// Thread 1          // Thread 2
x = 1;               y = 1;
r1 = y;              r2 = x;

// With sequential consistency, at least one thread must see the other's write,
// so r1 == 0 && r2 == 0 looks impossible.
// Without synchronization, the JMM allows r1 == 0 && r2 == 0: each thread may
// reorder its independent write and read, or the writes may sit in store buffers.
// Declaring x and y volatile forbids this outcome.
