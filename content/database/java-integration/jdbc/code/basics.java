public Optional<User> findByEmail(String email) throws SQLException {
    String sql = "SELECT id, name, email FROM users WHERE email = ?";
    try (Connection con = dataSource.getConnection();              // from the pool
         PreparedStatement ps = con.prepareStatement(sql)) {
        ps.setString(1, email);                                     // parameters are 1-based
        try (ResultSet rs = ps.executeQuery()) {
            if (!rs.next()) return Optional.empty();
            return Optional.of(new User(rs.getLong("id"), rs.getString("name"), rs.getString("email")));
        }
    }   // try-with-resources closes ResultSet, Statement, and returns the Connection to the pool
}

// executeQuery()  -> SELECT, returns a ResultSet
// executeUpdate() -> INSERT/UPDATE/DELETE, returns the number of affected rows
// execute()       -> anything, returns true if the result is a ResultSet

// Generated keys:
PreparedStatement ps = con.prepareStatement("INSERT INTO users(name) VALUES (?)",
                                            Statement.RETURN_GENERATED_KEYS);
// or in PostgreSQL: INSERT ... RETURNING id  with executeQuery()
