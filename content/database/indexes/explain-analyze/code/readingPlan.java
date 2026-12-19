EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.total FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE c.country = 'VN' AND o.created_at > now() - interval '7 days';

// Hash Join  (cost=35.50..1850.20 rows=120 width=16) (actual time=0.9..14.2 rows=4800 loops=1)
//   Hash Cond: (o.customer_id = c.id)
//   Buffers: shared hit=310 read=950
//   ->  Index Scan using idx_orders_created on orders o
//         (cost=0.43..1700.00 rows=6000 width=24) (actual time=0.02..9.1 rows=6100 loops=1)
//         Index Cond: (created_at > (now() - '7 days'::interval))
//   ->  Hash  (actual rows=800 loops=1)
//         ->  Seq Scan on customers c  (cost=0..30.0 rows=40 width=8) (actual rows=800 loops=1)
//               Filter: (country = 'VN')
//               Rows Removed by Filter: 200
// Planning Time: 0.3 ms
// Execution Time: 14.9 ms
//
// Read from the innermost (most indented) node outwards; each node feeds its parent.
// cost=startup..total   : planner's estimate in arbitrary units (not ms)
// rows= (estimate) vs actual rows= : here customers estimated 40, actual 800 -> bad statistics
// loops=N               : actual time and rows are PER LOOP; multiply by loops
// Buffers shared hit / read : pages from cache / from disk (or OS cache)
