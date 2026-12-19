EXPLAIN SELECT count(*) FROM events
WHERE created_at >= '2026-12-01' AND created_at < '2026-12-08';
// Aggregate
//   -> Index Only Scan using events_2026_12_created_at_idx on events_2026_12
// Only ONE partition is read: partition pruning.

EXPLAIN SELECT count(*) FROM events WHERE tenant_id = 42;
// Append
//   -> Index Only Scan on events_2026_11 ...
//   -> Index Only Scan on events_2026_12 ...
//   -> ... every partition: no condition on the partition key, no pruning

// Pruning also works with bind parameters at execution time (shown as "Subplans Removed").
// It does NOT work when the key is wrapped: WHERE date_trunc('month', created_at) = ...
