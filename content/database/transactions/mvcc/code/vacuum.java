// Dead tuples: versions no running or future snapshot can see anymore.
// VACUUM marks their space reusable (the file does not shrink), updates the visibility map
// (needed for Index Only Scans) and freezes old xids.

SELECT relname, n_live_tup, n_dead_tup, last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC;

// Autovacuum runs when dead tuples > 50 + 20% of the table (defaults).
// For a 100M-row table that is 20M dead rows: tune hot, big tables per table:
ALTER TABLE events SET (autovacuum_vacuum_scale_factor = 0.01,
                        autovacuum_analyze_scale_factor = 0.02);

// VACUUM FULL rewrites the table compactly but takes an ACCESS EXCLUSIVE lock:
// no reads or writes until done. Use pg_repack for online compaction.
