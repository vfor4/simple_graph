volatile int[] flags = new int[8];
flags[3] = 1;     // only the read of the reference `flags` is volatile;
                  // the element write has no visibility guarantee

AtomicIntegerArray safeFlags = new AtomicIntegerArray(8);
safeFlags.set(3, 1);   // volatile semantics per element
