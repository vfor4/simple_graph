Long sum = 0L;                          // wrapper type by mistake
for (long i = 0; i < 1_000_000; i++) {
    sum += i;                           // unbox, add, box a new Long each time
}

long fastSum = 0L;                      // primitive: no allocation
for (long i = 0; i < 1_000_000; i++) {
    fastSum += i;
}
