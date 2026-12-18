ConcurrentHashMap<String, Long> views = loadViews();

// Parallel bulk operations (Java 8); the first argument is the parallelism threshold
long total = views.reduceValuesToLong(1_000, Long::longValue, 0L, Long::sum);
String popular = views.search(1_000, (page, n) -> n > 1_000_000 ? page : null);
views.forEach(1_000, (page, n) -> report(page, n));

long size = views.mappingCount();   // preferred over size() for very large maps

// A concurrent Set:
Set<String> seen = ConcurrentHashMap.newKeySet();
