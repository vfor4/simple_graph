// Every row version (tuple) carries hidden columns:
//   xmin = id of the transaction that created it
//   xmax = id of the transaction that deleted or replaced it (0 if still live)

SELECT xmin, xmax, id, stock FROM products WHERE id = 1;
//  xmin | xmax | id | stock
//  1000 |    0 |  1 |   10

// Transaction 1005:  UPDATE products SET stock = 9 WHERE id = 1;
// An UPDATE does not overwrite: it writes a NEW version and marks the old one
//  xmin | xmax | id | stock
//  1000 | 1005 |  1 |   10      <- old version, still visible to older snapshots
//  1005 |    0 |  1 |    9      <- new version

// Visibility: a snapshot sees a version if xmin committed before the snapshot
// and xmax is 0, aborted, or not yet committed for that snapshot.
// -> readers keep seeing the old version while the writer works: no read locks needed.

// DELETE only sets xmax. The space is reclaimed later by VACUUM.
