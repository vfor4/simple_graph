// Keep 12 months of events.

// Without partitioning:
DELETE FROM events WHERE created_at < now() - interval '12 months';
// scans and deletes millions of rows, creates millions of dead tuples, needs VACUUM,
// generates huge WAL for replicas, takes hours

// With monthly partitions: remove a whole month as a metadata operation
ALTER TABLE events DETACH PARTITION events_2025_11 CONCURRENTLY;   // PG 14+, no blocking
DROP TABLE events_2025_11;                 // or archive it first (pg_dump, move to cold storage)
// seconds, no dead tuples, no VACUUM

// Loading a month of data: fill a separate table, then ATTACH it
ALTER TABLE events ATTACH PARTITION events_2027_01
    FOR VALUES FROM ('2027-01-01') TO ('2027-02-01');
