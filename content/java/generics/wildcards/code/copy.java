// The JDK signature of Collections.copy:
public static <T> void copy(List<? super T> dest, List<? extends T> src)

List<Object> dest = new ArrayList<>(List.of("x", "y"));
List<String> src = List.of("a", "b");
Collections.copy(dest, src);     // T = String: dest consumes, src produces

// And of Collections.max:
public static <T extends Object & Comparable<? super T>> T max(Collection<? extends T> coll)
