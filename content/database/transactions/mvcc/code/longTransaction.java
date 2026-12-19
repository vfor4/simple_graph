// A transaction that stays open keeps its snapshot alive.
// VACUUM cannot remove any row version that this snapshot might still need,
// in ANY table, so dead tuples pile up everywhere -> bloat, slower scans and index lookups.

// Typical Java causes:
//  - @Transactional around a slow HTTP call, a file upload or a long batch loop
//  - a connection left "idle in transaction" (exception path without rollback, manual JDBC)
//  - a reporting query running for hours on the primary

SELECT pid, state, now() - xact_start AS tx_age, query
FROM pg_stat_activity
WHERE xact_start IS NOT NULL
ORDER BY xact_start;                  // look for "idle in transaction" with a large age

// Safety nets (postgresql.conf or per role):
//   idle_in_transaction_session_timeout = '60s'
//   statement_timeout = '30s'
