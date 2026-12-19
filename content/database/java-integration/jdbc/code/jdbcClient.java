// Spring's JdbcClient (6.1+): the same JDBC, without the boilerplate
@Repository
public class UserDao {
    private final JdbcClient jdbc;
    public UserDao(JdbcClient jdbc) { this.jdbc = jdbc; }       // auto-configured by Spring Boot

    public Optional<User> findByEmail(String email) {
        return jdbc.sql("SELECT id, name, email FROM users WHERE email = :email")
                   .param("email", email)
                   .query(User.class)                         // maps columns to record components
                   .optional();
    }

    public int rename(long id, String name) {
        return jdbc.sql("UPDATE users SET name = :name WHERE id = :id")
                   .param("name", name).param("id", id)
                   .update();
    }
}
// Connections come from the pool, take part in @Transactional,
// and SQLExceptions are translated to Spring's DataAccessException hierarchy
// (DuplicateKeyException, DataIntegrityViolationException, ...).
