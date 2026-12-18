Map<String, Integer> wordCount = new HashMap<>();

for (String w : words) {
    wordCount.merge(w, 1, Integer::sum);                 // insert or add
}

wordCount.getOrDefault("java", 0);
wordCount.putIfAbsent("kotlin", 0);
wordCount.computeIfPresent("java", (k, v) -> v * 2);
wordCount.compute("go", (k, v) -> v == null ? 1 : v + 1);

for (Map.Entry<String, Integer> e : wordCount.entrySet()) {   // iterate entries,
    System.out.println(e.getKey() + "=" + e.getValue());       // not keySet + get
}
