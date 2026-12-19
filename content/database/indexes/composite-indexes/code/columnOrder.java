CREATE INDEX idx_orders_cust_status_created ON orders (customer_id, status, created_at);
// Sorted like a phone book: by customer_id, then status within it, then created_at.

// Uses the index fully (leftmost prefix):
WHERE customer_id = 7
WHERE customer_id = 7 AND status = 'PAID'
WHERE customer_id = 7 AND status = 'PAID' AND created_at > now() - interval '30 days'
WHERE customer_id = 7 ORDER BY status, created_at

// Uses only the customer_id part, then filters:
WHERE customer_id = 7 AND created_at > ...          // status skipped -> created_at not used for the search

// Cannot search by it (no leading column):
WHERE status = 'PAID'                               // usually Seq Scan (or a full index scan)
WHERE created_at > ...

// Rule of thumb for column order:
// 1. columns compared with =       first
// 2. then the column used for a range or ORDER BY   last
// (a range in the middle stops the following columns from narrowing the search)
