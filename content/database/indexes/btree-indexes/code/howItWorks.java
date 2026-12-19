CREATE INDEX idx_orders_customer ON orders (customer_id);

// A B-tree index is a balanced tree of sorted keys; leaves point to table rows (TIDs):
//
//                    [ 500 | 1000 ]
//          /               |              \
//   [100|200|300]     [600|700|800]    [1200|1500]
//    leaves: key -> (page, row) in the table (the "heap"), linked left to right
//
// WHERE customer_id = 700      : walk root -> leaf (3-4 page reads for millions of rows)
// WHERE customer_id BETWEEN .. : find the first key, then scan the linked leaves
// ORDER BY customer_id LIMIT 10: read the leaves in order, no sort needed
//
// Supported operators: =  <  <=  >  >=  BETWEEN  IN  IS NULL  LIKE 'abc%' (with C collation
// or text_pattern_ops)

// Costs: extra disk space, and every INSERT/UPDATE/DELETE of an indexed column updates the index.
