Map<String, Integer> stock = new HashMap<>();   // table not allocated yet

stock.put("apple", 3);
// 1. h = "apple".hashCode()
// 2. hash = h ^ (h >>> 16)          spread high bits into low bits
// 3. index = (table.length - 1) & hash
// 4. empty bucket -> new node; otherwise walk the bucket:
//    same hash && equals(key) -> replace value, else append

stock.merge("apple", 2, Integer::sum);          // 5
stock.computeIfAbsent("pear", k -> 0);         // 0
stock.getOrDefault("kiwi", 0);                  // 0, no entry created
