int data = 0;                     // plain field
volatile boolean ready = false;

// Thread A
data = 42;                        // (1)
ready = true;                     // (2) volatile write

// Thread B
if (ready) {                      // (3) volatile read sees true
    System.out.println(data);     // (4) guaranteed to print 42
}
// (1) happens-before (2) by program order, (2) happens-before (3)
// because (3) reads the value written by (2), so (1) happens-before (4).
