CREATE INDEX idx_users_email      ON users (email);
CREATE INDEX idx_orders_created   ON orders (created_at);

// 1. Function or expression on the column: the index stores email, not lower(email)
SELECT * FROM users WHERE lower(email) = 'ann@x.com';            // Seq Scan
CREATE INDEX idx_users_email_lower ON users (lower(email));      // expression index fixes it

// 2. Leading wildcard: the tree is sorted by the beginning of the string
SELECT * FROM users WHERE email LIKE '%@gmail.com';              // Seq Scan (use pg_trgm + GIN)

// 3. Type mismatch / casting the column
SELECT * FROM orders WHERE created_at::date = '2026-12-01';      // Seq Scan
SELECT * FROM orders WHERE created_at >= '2026-12-01'
                       AND created_at <  '2026-12-02';           // Index Scan: keep the column bare

// 4. Low selectivity: the condition matches a large part of the table
SELECT * FROM orders WHERE status <> 'CANCELLED';                // 95% of rows: Seq Scan is cheaper

// 5. Wrong column order in a composite index (see composite indexes)
// 6. Stale statistics after a bulk load: the planner misjudges row counts -> run ANALYZE
