// Every UPDATE creates a new row version. Normally every index must get an entry
// pointing to the new version too, even indexes on columns that did not change.

// HOT (Heap-Only Tuple) update: if
//   1. no indexed column changed, and
//   2. the new version fits on the SAME page,
// the indexes are not touched at all: much cheaper, less index bloat.

// Help HOT updates on frequently updated tables:
ALTER TABLE sessions SET (fillfactor = 80);   // leave 20% free space on each page
// and do not index columns that change constantly (last_seen_at, counters) unless needed.

SELECT relname, n_tup_upd, n_tup_hot_upd FROM pg_stat_user_tables;   // HOT ratio
