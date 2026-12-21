// Throwable
// ├── Error                      unchecked: the JVM itself is in trouble, don't catch
// │   ├── OutOfMemoryError       heap (or metaspace...) full, GC cannot free enough
// │   └── StackOverflowError     the thread's call stack is too deep (runaway recursion)
// └── Exception                  checked (except RuntimeException): the outside world failed
//     ├── IOException            file missing, disk full, connection dropped
//     ├── SQLException           database down, constraint violated, bad SQL
//     └── RuntimeException       unchecked: programming errors, a bug to fix
//         ├── NullPointerException       null where an object is required
//         ├── IllegalArgumentException   an argument value is invalid (quantity = -1)
//         └── IllegalStateException      the call is not allowed in the object's current state

String read(Path path) throws IOException {     // checked: must be declared
    return Files.readString(path);
}

int parse(String s) {                            // unchecked: no declaration needed
    return Integer.parseInt(s);                  // may throw NumberFormatException
}
