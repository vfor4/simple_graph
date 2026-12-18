Map<String, Integer> hits = new HashMap<>();

// Called from many request threads at once:
void record(String page) {
    hits.put(page, hits.getOrDefault(page, 0) + 1);   // lost updates, broken state
}

// Thread-safe and atomic per key:
Map<String, Integer> safeHits = new ConcurrentHashMap<>();

void recordSafely(String page) {
    safeHits.merge(page, 1, Integer::sum);
}
