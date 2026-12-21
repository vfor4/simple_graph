// HashSet / HashMap: O(1) contains/get/put, but keys come back in no order,
// and "the key nearest to X" or "all keys between A and B" means scanning every key: O(n).
// TreeSet / TreeMap: O(log n) for everything, keys always sorted, plus navigation methods.

// 1. Nearest match: free appointment slots
TreeSet<LocalTime> freeSlots = new TreeSet<>(List.of(
        LocalTime.of(9, 0), LocalTime.of(10, 30), LocalTime.of(14, 0), LocalTime.of(16, 0)));

freeSlots.ceiling(LocalTime.of(10, 15));    // 10:30  first slot at or after 10:15
freeSlots.floor(LocalTime.of(10, 15));      // 09:00  last slot at or before 10:15
freeSlots.subSet(LocalTime.of(10, 0), LocalTime.of(15, 0));   // [10:30, 14:00]
freeSlots.pollFirst();                      // 09:00  earliest slot, removed from the set

// 2. Range by key: events of the last 5 minutes (sliding window)
TreeMap<LocalTime, String> events = new TreeMap<>();
events.put(LocalTime.of(10, 2), "login");
events.put(LocalTime.of(10, 7), "pay");
events.put(LocalTime.of(10, 9), "logout");

LocalTime cutoff = LocalTime.of(10, 5);
events.tailMap(cutoff, true);               // {10:07=pay, 10:09=logout}
events.headMap(cutoff).clear();             // drop older events: views write through to the map
events.firstEntry();                        // 10:07=pay   oldest remaining
events.lastEntry();                         // 10:09=logout newest

// Same with a HashMap: copy all keys, filter or sort them on every query.
