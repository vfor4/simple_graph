// Sticky sessions tie a user to one server: if it dies, the session is lost,
// and load stays uneven. Keep the servers stateless instead.

// Option 1: store HTTP sessions in Redis (Spring Session), shared by all servers.
//   implementation 'org.springframework.session:spring-session-data-redis'
@Configuration
@EnableRedisHttpSession
class SessionConfig { }

// Option 2: no server-side session: the client sends a signed token (e.g. a JWT)
// with each request, and any server can verify it.
