//                     dirty read   non-repeatable   phantom   lost update     write skew
// READ COMMITTED      no           possible         possible  possible        possible     <- default
// REPEATABLE READ     no           no               no*       error (retry)   possible
// SERIALIZABLE        no           no               no        error (retry)   error (retry)
// * PostgreSQL's REPEATABLE READ is snapshot isolation: stronger than the SQL standard requires.

// READ COMMITTED: every STATEMENT sees a new snapshot of committed data.
// REPEATABLE READ: the whole TRANSACTION sees the snapshot taken at its first query.
//   Updating a row that another transaction changed and committed meanwhile fails:
//   ERROR: could not serialize access due to concurrent update        (SQLSTATE 40001)
// SERIALIZABLE: like REPEATABLE READ, plus detection of dangerous read/write patterns (SSI):
//   ERROR: could not serialize access due to read/write dependencies among transactions  (40001)

BEGIN ISOLATION LEVEL REPEATABLE READ;
...
COMMIT;
