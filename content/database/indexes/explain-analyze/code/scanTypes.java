// Seq Scan            read the whole table; fine for small tables or most rows
// Index Scan          walk the index, fetch each row from the table, in index order
// Index Only Scan     answer from the index alone (Heap Fetches: 0 is ideal)
// Bitmap Heap Scan    collect matching locations from one or more indexes, read pages in order
//   -> Bitmap Index Scan
//
// Nested Loop         for each outer row, look up inner rows (good with an index, few outer rows)
// Hash Join           hash the smaller input, probe with the larger (equality joins)
// Merge Join          walk two sorted inputs
//
// Sort                (Sort Method: external merge  Disk: 52000kB  -> work_mem too small)
// Limit               stops the child early: "ORDER BY x LIMIT 10" + index on x = very cheap
// HashAggregate / GroupAggregate    GROUP BY

// Red flags:
//  Seq Scan on a big table with "Rows Removed by Filter" large and few rows returned -> missing index
//  estimated rows far from actual rows (10x or more)                                  -> run ANALYZE
//  Nested Loop with loops=50000 on the inner side                                     -> wrong join choice
//  Sort ... Disk                                                                      -> index for ORDER BY or more work_mem
