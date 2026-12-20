// Mặc định: key null gây NullPointerException
TreeMap<String, Integer> map = new TreeMap<>();
map.put(null, 10);

// Cho phép key null và đặt null lên đầu
TreeMap<String, Integer> map2 = new TreeMap<>(
    Comparator.nullsFirst(Comparator.naturalOrder())
);

map2.put("Banana", 20);
map2.put(null, 10);
map2.put("Apple", 30);

// Kết quả: {null=10, Apple=30, Banana=20}