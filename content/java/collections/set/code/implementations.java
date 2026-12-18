Set<String> hash   = new HashSet<>(List.of("pear", "apple", "fig"));
Set<String> linked = new LinkedHashSet<>(List.of("pear", "apple", "fig"));
Set<String> tree   = new TreeSet<>(List.of("pear", "apple", "fig"));

hash;     // some order, e.g. [fig, apple, pear]: not specified
linked;   // [pear, apple, fig]: insertion order
tree;     // [apple, fig, pear]: sorted

TreeSet<Integer> scores = new TreeSet<>(List.of(10, 40, 70, 90));
scores.ceiling(50);        // 70: smallest >= 50
scores.headSet(70);        // [10, 40]
scores.descendingSet();    // [90, 70, 40, 10]
