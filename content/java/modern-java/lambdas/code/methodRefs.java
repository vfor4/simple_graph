// 1. Static method
Function<String, Integer> parse = Integer::parseInt;        // s -> Integer.parseInt(s)

// 2. Instance method of a particular object
String prefix = "id-";
Predicate<String> hasPrefix = prefix::equals;               // s -> prefix.equals(s)

// 3. Instance method of an arbitrary object of a type
Function<String, String> trim = String::trim;               // s -> s.trim()
Comparator<String> byIgnoreCase = String::compareToIgnoreCase;   // (a, b) -> a.compareToIgnoreCase(b)

// 4. Constructor
Supplier<List<String>> newList = ArrayList::new;            // () -> new ArrayList<>()
Function<Integer, int[]> newArray = int[]::new;             // n -> new int[n]
