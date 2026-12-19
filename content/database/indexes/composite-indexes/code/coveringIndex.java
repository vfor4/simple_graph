// Frequent query: list a customer's order ids and totals
SELECT id, total FROM orders WHERE customer_id = 7;

CREATE INDEX idx_orders_customer ON orders (customer_id);
// Index Scan: find entries in the index, then fetch every row from the table for "total"

// INCLUDE (total) alone is not enough: the query also selects id, which is not in the index.
CREATE INDEX idx_orders_customer_cov ON orders (customer_id) INCLUDE (id, total);

// EXPLAIN:  Index Only Scan using idx_orders_customer_cov on orders
//           Heap Fetches: 0          <- 0 only if VACUUM has marked the pages all-visible

// INCLUDE columns are stored in the leaves but not sorted or searchable:
// good for payload, useless in WHERE. They make the index bigger: include only what hot queries need.
