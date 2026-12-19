// Dirty read: reading another transaction's UNCOMMITTED change
//   never happens in PostgreSQL (READ UNCOMMITTED behaves like READ COMMITTED)

// Non-repeatable read: the same row read twice gives different values
// T1: SELECT balance FROM accounts WHERE id = 1;   -> 100
// T2: UPDATE accounts SET balance = 50 WHERE id = 1; COMMIT;
// T1: SELECT balance FROM accounts WHERE id = 1;   -> 50   (READ COMMITTED)   100 (REPEATABLE READ)

// Phantom read: the same query returns new rows
// T1: SELECT count(*) FROM orders WHERE day = today;   -> 10
// T2: INSERT INTO orders (day) VALUES (today); COMMIT;
// T1: SELECT count(*) FROM orders WHERE day = today;   -> 11 (READ COMMITTED)   10 (REPEATABLE READ)

// Lost update: two read-modify-write cycles, one overwrites the other
// T1: SELECT stock -> 10        T2: SELECT stock -> 10
// T1: UPDATE SET stock = 9      T2: UPDATE SET stock = 9   (should be 8)

// Write skew: two transactions read the same data, write DIFFERENT rows, break a rule together
// Rule: at least one doctor on call.  Ann and Bob are on call.
// T1: count on call = 2 -> Ann goes off call     T2: count on call = 2 -> Bob goes off call
// Result: nobody on call. Only SERIALIZABLE prevents this.
