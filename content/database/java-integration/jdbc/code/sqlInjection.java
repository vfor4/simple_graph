// BAD: user input concatenated into SQL
String sql = "SELECT * FROM users WHERE email = '" + email + "'";
// email = "' OR '1'='1"            -> WHERE email = '' OR '1'='1'     returns every user
// email = "'; DROP TABLE users; --" -> a second statement

// GOOD: a parameter is sent separately from the SQL text and is always treated as a value
PreparedStatement ps = con.prepareStatement("SELECT * FROM users WHERE email = ?");
ps.setString(1, email);

// Parameters can only replace VALUES, not identifiers or keywords:
"SELECT * FROM users ORDER BY ?"            // does not sort by the column name!
// For dynamic column names or sort direction, use a whitelist:
String column = Set.of("name", "created_at").contains(sort) ? sort : "id";
String dir = "desc".equalsIgnoreCase(direction) ? "DESC" : "ASC";
String sql = "SELECT * FROM users ORDER BY " + column + " " + dir;

// The same rule applies to JPQL/HQL strings and @Query(nativeQuery = true): use :params.
