// 1. Find the slow queries first: pg_stat_statements (extension, enable in shared_preload_libraries)
SELECT query, calls, mean_exec_time, total_exec_time
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10;

// 2. Log slow statements with their plans automatically
// postgresql.conf:
//   log_min_duration_statement = 500ms
//   shared_preload_libraries = 'auto_explain'
//   auto_explain.log_min_duration = 500ms

// 3. Reproduce with the real parameters. Hibernate shows SQL with "?":
//    spring.jpa.show-sql=true / logging.level.org.hibernate.orm.jdbc.bind=TRACE  (Hibernate 6)
//    then run EXPLAIN (ANALYZE, BUFFERS) with those values in psql.

// 4. Careful: EXPLAIN ANALYZE EXECUTES the statement
BEGIN;
EXPLAIN ANALYZE DELETE FROM orders WHERE created_at < '2020-01-01';
ROLLBACK;                                  // undo the delete
