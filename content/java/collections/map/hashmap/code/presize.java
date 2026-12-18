// Expecting about 1000 entries.

// Resizes several times: 16 -> 32 -> ... -> 2048
Map<Long, Order> a = new HashMap<>();

// Capacity 1024, but threshold is 1024 * 0.75 = 768, so it still resizes once
Map<Long, Order> b = new HashMap<>(1000);

// Java 19+: sized so that 1000 entries fit without resizing
Map<Long, Order> c = HashMap.newHashMap(1000);
