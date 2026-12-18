List<String> list = new ArrayList<>(List.of("a", "b", "c"));

for (String s : list) {               // the for-each loop uses an Iterator
    if (s.equals("a")) list.remove(s);    // structural change -> CME on next()
}

// Surprise: removing the second-to-last element does NOT throw,
// because hasNext() returns false before next() can check modCount.
List<String> l2 = new ArrayList<>(List.of("a", "b", "c"));
for (String s : l2) {
    if (s.equals("b")) l2.remove(s);     // no exception, "c" is silently skipped
}
