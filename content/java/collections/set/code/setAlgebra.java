Set<String> a = new HashSet<>(Set.of("java", "sql", "docker"));
Set<String> b = Set.of("java", "kotlin");

Set<String> union = new HashSet<>(a);
union.addAll(b);              // [java, sql, docker, kotlin]

Set<String> intersection = new HashSet<>(a);
intersection.retainAll(b);    // [java]

Set<String> difference = new HashSet<>(a);
difference.removeAll(b);      // [sql, docker]
