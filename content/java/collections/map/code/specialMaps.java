// EnumMap: array indexed by ordinal, iteration in declaration order
Map<DayOfWeek, List<Shift>> schedule = new EnumMap<>(DayOfWeek.class);

// LinkedHashMap in access order: building block for LRU caches
Map<String, Image> lru = new LinkedHashMap<>(16, 0.75f, true);

// IdentityHashMap: compares keys with ==, not equals (for graph traversal, serialization)
Map<Object, Boolean> visited = new IdentityHashMap<>();

// WeakHashMap: entries disappear once the KEY is only weakly reachable
Map<Widget, Metadata> extra = new WeakHashMap<>();

// Unmodifiable
Map<String, Integer> limits = Map.of("free", 10, "pro", 100);
