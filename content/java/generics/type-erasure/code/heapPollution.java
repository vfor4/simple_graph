List<String> strings = new ArrayList<>();
List raw = strings;                  // raw type: compiler warning only
raw.add(42);                         // heap pollution: an Integer in a List<String>

String s = strings.get(0);           // ClassCastException here, far from the bug

// Detect it early with a checked view:
List<String> safe = Collections.checkedList(new ArrayList<>(), String.class);
((List) safe).add(42);               // ClassCastException immediately
