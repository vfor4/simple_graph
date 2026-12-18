class Resource implements AutoCloseable {
    @Override public void close() {
        throw new IllegalStateException("close failed");
    }
}

try (Resource r = new Resource()) {
    throw new RuntimeException("body failed");
} catch (RuntimeException e) {
    e.getMessage();                  // "body failed": the primary exception wins
    e.getSuppressed()[0].getMessage();   // "close failed": attached, not lost
}
