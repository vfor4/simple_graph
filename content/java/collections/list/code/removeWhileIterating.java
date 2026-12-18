List<String> names = new ArrayList<>(List.of("ann", "bob", "amy"));

for (String n : names) {
    if (n.startsWith("a")) names.remove(n);   // ConcurrentModificationException
}

names.removeIf(n -> n.startsWith("a"));      // Java 8: safe and O(n)

Iterator<String> it = names.iterator();      // or the iterator's own remove
while (it.hasNext()) {
    if (it.next().startsWith("a")) it.remove();
}
