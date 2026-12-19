// Most ALTER TABLE forms take an ACCESS EXCLUSIVE lock: even SELECTs wait.
// Worse: while the ALTER waits for a long-running query to finish, every new query
// queues BEHIND the ALTER -> the table is blocked for everyone.

// Always set a lock timeout in migrations and retry later instead of blocking traffic:
SET lock_timeout = '5s';
ALTER TABLE orders ADD COLUMN note text;

// Fast (metadata only, PostgreSQL 11+):
ALTER TABLE orders ADD COLUMN note text;                          // nullable
ALTER TABLE orders ADD COLUMN status text NOT NULL DEFAULT 'NEW'; // constant default: no rewrite
DROP INDEX CONCURRENTLY ...; CREATE INDEX CONCURRENTLY ...;

// Slow (rewrites or scans the whole table under a strong lock):
ALTER TABLE orders ALTER COLUMN total TYPE numeric(12,2);   // type change: rewrite
ALTER TABLE orders ADD COLUMN id2 uuid DEFAULT gen_random_uuid(); // volatile default: rewrite
ALTER TABLE orders ADD CONSTRAINT fk ... FOREIGN KEY ...;   // validates all rows while locked

// Safer: add constraints without checking existing rows, then validate with a weaker lock
ALTER TABLE orders ADD CONSTRAINT fk_orders_customer
      FOREIGN KEY (customer_id) REFERENCES customers(id) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_customer;

// CREATE INDEX CONCURRENTLY cannot run in a transaction:
// Flyway: put it alone in a migration and disable the transaction for it
// (executeInTransaction=false in a script config file V13__idx.sql.conf)
