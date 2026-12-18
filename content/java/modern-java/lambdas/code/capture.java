int threshold = 10;                       // effectively final: never reassigned
Predicate<Integer> big = n -> n > threshold;
// threshold = 20;                        // would make the lambda above a compile error

int count = 0;
// list.forEach(x -> count++);            // error: count is not effectively final

AtomicInteger counter = new AtomicInteger();
list.forEach(x -> counter.incrementAndGet());   // works, but prefer:
long total = list.stream().count();
