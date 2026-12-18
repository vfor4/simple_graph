// 1. removeIf
list.removeIf(s -> s.startsWith("tmp"));

// 2. Iterator.remove
for (Iterator<String> it = list.iterator(); it.hasNext(); ) {
    if (it.next().startsWith("tmp")) it.remove();
}

// 3. Collect changes, apply after the loop
List<String> toAdd = new ArrayList<>();
for (String s : list) toAdd.add(s + "-copy");
list.addAll(toAdd);

// 4. Concurrent collections: fail-safe iteration
List<String> cow = new CopyOnWriteArrayList<>(list);
for (String s : cow) cow.add("x");        // iterates the old snapshot, no exception
