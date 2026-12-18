Map<String, String> map = new HashMap<>();
map.put("a", null);

map.get("a");            // null
map.get("b");            // null as well
map.containsKey("a");    // true: the only way to tell them apart

map.put(null, "x");      // allowed: one null key, stored in bucket 0
// ConcurrentHashMap and Hashtable throw NullPointerException for both
