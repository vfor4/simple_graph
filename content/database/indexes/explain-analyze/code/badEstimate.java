// After a bulk import of 5 million rows, a query becomes slow:
// Nested Loop  (rows=1)  (actual rows=480000 loops=1)
//   -> Seq Scan on imports (rows=1) (actual rows=480000)       estimate 1, actual 480000
//   -> Index Scan on products (actual ... loops=480000)          480000 index lookups

// The planner thought "imports" was almost empty: statistics were from before the import.
ANALYZE imports;                     // autovacuum would do it later; do it right after bulk loads
// -> Hash Join, 100x faster

// Correlated columns (city and zip code) also fool estimates, which assume independence:
CREATE STATISTICS st_addr (dependencies) ON city, zip FROM addresses;
ANALYZE addresses;

// More detailed statistics for a skewed column:
ALTER TABLE orders ALTER COLUMN status SET STATISTICS 1000;   // default 100
