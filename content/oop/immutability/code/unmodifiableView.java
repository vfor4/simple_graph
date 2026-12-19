List<String> source = new ArrayList<>(List.of("a", "b"));

List<String> view = Collections.unmodifiableList(source);   // read-only view
List<String> copy = List.copyOf(source);                    // unmodifiable snapshot (Java 10+)

source.add("c");
System.out.println(view);   // [a, b, c]  reads go through to the source
System.out.println(copy);   // [a, b]     the copy is unaffected

view.add("d");              // UnsupportedOperationException
copy.add("d");              // UnsupportedOperationException
