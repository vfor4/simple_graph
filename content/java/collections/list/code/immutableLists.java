List<String> a = List.of("x", "y");             // Java 9: unmodifiable, no nulls
List<String> b = Arrays.asList("x", "y");       // fixed-size view of the array
List<String> c = Collections.unmodifiableList(source);   // read-only VIEW of source
List<String> d = List.copyOf(source);           // Java 10: unmodifiable copy

a.add("z");          // UnsupportedOperationException
b.set(0, "z");       // allowed: writes through to the array
b.add("z");          // UnsupportedOperationException: size is fixed
source.add("z");     // c now shows "z" too; d does not
List.of("x", null);  // NullPointerException
