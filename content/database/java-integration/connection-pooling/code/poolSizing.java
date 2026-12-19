// More connections is NOT more throughput. PostgreSQL runs one process per connection;
// beyond roughly (CPU cores x 2) + effective spindles, they mostly wait on each other.
// HikariCP's starting point: connections = (core_count * 2) + effective_spindle_count
// e.g. an 8-core DB server with SSDs -> about 17-20 connections in TOTAL

// The budget is shared by every instance:
//   max_connections (PostgreSQL, default 100)
//   >= instances x maximum-pool-size + admin/migration/monitoring connections
//   6 pods x 30 = 180 > 100  -> "FATAL: sorry, too many clients already" on scale-out

// With many instances (or serverless), put PgBouncer in transaction mode in front:
// thousands of client connections -> a few dozen server connections.

// Measure, don't guess: Hikari metrics in Micrometer
//   hikaricp_connections_active, hikaricp_connections_pending,
//   hikaricp_connections_acquire_seconds, hikaricp_connections_usage_seconds
