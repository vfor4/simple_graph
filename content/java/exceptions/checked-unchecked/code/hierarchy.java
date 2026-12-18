// Throwable
// ├── Error                      unchecked: serious JVM problems
// │   ├── OutOfMemoryError
// │   └── StackOverflowError
// └── Exception                  checked (except RuntimeException)
//     ├── IOException
//     ├── SQLException
//     └── RuntimeException       unchecked: programming errors
//         ├── NullPointerException
//         ├── IllegalArgumentException
//         └── IllegalStateException

String read(Path path) throws IOException {     // checked: must be declared
    return Files.readString(path);
}

int parse(String s) {                            // unchecked: no declaration needed
    return Integer.parseInt(s);                  // may throw NumberFormatException
}
