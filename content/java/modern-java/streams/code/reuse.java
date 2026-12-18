Stream<String> s = list.stream();
s.count();
s.count();          // IllegalStateException: stream has already been operated upon or closed

// Side effects in parallel streams are data races:
List<Integer> result = new ArrayList<>();
IntStream.range(0, 1000).parallel().forEach(result::add);   // may lose elements or throw
List<Integer> safe = IntStream.range(0, 1000).parallel().boxed().toList();
