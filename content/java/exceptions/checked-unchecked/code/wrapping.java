// Translate a checked exception into one that fits the layer, keeping the cause
public User load(long id) {
    try {
        return repository.find(id);
    } catch (SQLException e) {
        throw new DataAccessException("Could not load user " + id, e);   // cause kept
    }
}

// Lambdas cannot throw checked exceptions through Function/Consumer:
List<String> contents = paths.stream()
        .map(path -> {
            try {
                return Files.readString(path);
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            }
        })
        .toList();
