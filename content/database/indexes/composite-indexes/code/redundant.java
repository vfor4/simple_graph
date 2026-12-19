CREATE INDEX a ON orders (customer_id);
CREATE INDEX b ON orders (customer_id, created_at);
// "a" is redundant: "b" serves WHERE customer_id = ? as well (leftmost prefix). Drop "a".

CREATE INDEX c ON orders (created_at, customer_id);
// NOT redundant with "b": different leading column, serves WHERE created_at > ...

// Two single-column indexes vs one composite:
CREATE INDEX x ON orders (customer_id);
CREATE INDEX y ON orders (status);
// WHERE customer_id = 7 AND status = 'PAID' -> PostgreSQL can combine x and y (BitmapAnd),
// but one index on (customer_id, status) is faster and also gives sorted output.

// Find indexes that are never used:
SELECT relname, indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid))
FROM pg_stat_user_indexes ORDER BY idx_scan, pg_relation_size(indexrelid) DESC;
