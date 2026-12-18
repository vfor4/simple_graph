static void swapFirstTwo(List<?> list) {
    // list.set(0, list.get(1));     // error: capture of ? is unknown
    swapHelper(list);                // delegate to a generic helper
}

private static <T> void swapHelper(List<T> list) {   // T captures the wildcard
    T tmp = list.get(0);
    list.set(0, list.get(1));
    list.set(1, tmp);
}
