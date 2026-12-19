// LIST: by discrete values
CREATE TABLE orders (...) PARTITION BY LIST (region);
CREATE TABLE orders_eu   PARTITION OF orders FOR VALUES IN ('DE', 'FR', 'NL');
CREATE TABLE orders_asia PARTITION OF orders FOR VALUES IN ('VN', 'SG', 'JP');

// HASH: spread rows evenly when there is no natural range (rarely needed)
CREATE TABLE sessions (...) PARTITION BY HASH (user_id);
CREATE TABLE sessions_p0 PARTITION OF sessions FOR VALUES WITH (MODULUS 4, REMAINDER 0);
// ... p1, p2, p3

// Sub-partitioning: a partition can itself be partitioned (e.g. by month, then by region).

// Rules of thumb:
//  - consider partitioning when a table is in the hundreds of GB or needs bulk retention
//  - pick the key that (almost) every query filters on
//  - keep partitions in the tens to low hundreds, not thousands
