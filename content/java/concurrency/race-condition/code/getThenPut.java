Map<String, Integer> counts = new ConcurrentHashMap<>();

// Broken: each call is thread-safe, the sequence is not
void countBroken(String word) {
    Integer old = counts.get(word);                    // A and B both read 3
    counts.put(word, old == null ? 1 : old + 1);       // A and B both write 4
}

// Fixed: one atomic call does the whole read-modify-write
void count(String word) {
    counts.merge(word, 1, Integer::sum);
}

// Same idea for lazy loading: the loader runs at most once per key
Map<String, Report> cache = new ConcurrentHashMap<>();

Report report(String id) {
    return cache.computeIfAbsent(id, this::loadReport);
}
