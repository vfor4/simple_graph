List<Integer> big = new ArrayList<>(IntStream.range(0, 1_000_000).boxed().toList());
List<Integer> page = big.subList(0, 10);      // a VIEW, not a copy

big.add(42);          // structural change to the backing list
page.get(0);          // ConcurrentModificationException

List<Integer> safePage = new ArrayList<>(big.subList(0, 10));   // copy if kept
