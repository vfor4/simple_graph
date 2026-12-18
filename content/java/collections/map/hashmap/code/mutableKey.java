List<String> key = new ArrayList<>(List.of("a"));
Map<List<String>, String> map = new HashMap<>();
map.put(key, "value");

key.add("b");                      // hashCode of the key changes

map.get(key);                      // null: looks in a different bucket
map.containsKey(List.of("a"));     // false: right bucket, but equals fails
map.size();                        // 1: the entry is still there, unreachable
