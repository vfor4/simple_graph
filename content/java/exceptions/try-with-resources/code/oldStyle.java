// Before Java 7: verbose, and an exception from close() hides the real one
InputStream in = null;
try {
    in = new FileInputStream(file);
    process(in);                     // suppose this throws
} finally {
    if (in != null) {
        in.close();                  // if this also throws, process()'s exception is lost
    }
}
