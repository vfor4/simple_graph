class Tags {
    private final List<String> tags = new ArrayList<>();

    List<String> tags() { return tags; }
}

Tags t = new Tags();
t.tags().add("java");    // compiles and works: final froze the reference, not the list
t.tags().clear();        // so does this

// final only means the field is assigned exactly once:
// t.tags = new ArrayList<>();   // this is what final forbids
