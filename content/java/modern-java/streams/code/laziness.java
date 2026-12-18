Stream.of("a", "bb", "ccc", "dddd")
      .filter(s -> { System.out.println("filter " + s); return s.length() > 1; })
      .map(s -> { System.out.println("map " + s); return s.toUpperCase(); })
      .findFirst();

// Prints:
// filter a
// filter bb
// map bb
// Elements flow one at a time, and findFirst stops the pipeline early.
// Without a terminal operation, nothing is printed at all.
