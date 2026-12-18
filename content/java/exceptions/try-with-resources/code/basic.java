// Resources are closed automatically, in reverse order of declaration
try (Connection conn = dataSource.getConnection();
     PreparedStatement ps = conn.prepareStatement("SELECT name FROM users WHERE id = ?")) {
    ps.setLong(1, id);
    try (ResultSet rs = ps.executeQuery()) {
        return rs.next() ? rs.getString(1) : null;
    }
}   // closes rs, then ps, then conn, even if an exception is thrown

// Java 9: an effectively final variable can be used directly
BufferedReader reader = Files.newBufferedReader(path);
try (reader) {
    return reader.readLine();
}
