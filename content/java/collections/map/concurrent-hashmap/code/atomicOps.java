ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();

void record(String page) {
    hits.computeIfAbsent(page, p -> new LongAdder()).increment();   // atomic per key
}

ConcurrentHashMap<String, Integer> stock = new ConcurrentHashMap<>();
stock.merge("apple", 5, Integer::sum);                 // atomic read-modify-write
stock.compute("apple", (k, v) -> v == null || v <= 1 ? null : v - 1);   // null removes
