BEGIN;
SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;   // row locked until COMMIT/ROLLBACK
// another transaction doing SELECT ... FOR UPDATE or UPDATE on row 1 now WAITS
// plain SELECT (no FOR UPDATE) is NOT blocked: it reads its MVCC snapshot
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;                                                  // waiting transaction continues

// Lock strengths (row level):
// FOR UPDATE         exclusive: you will update or delete the row
// FOR NO KEY UPDATE  like FOR UPDATE but allows FK checks from child rows (what UPDATE takes)
// FOR SHARE          others may read-lock too, nobody may update
// FOR KEY SHARE      only blocks deleting or changing the key (what FK checks take)

// Don't wait forever:
SELECT ... FOR UPDATE NOWAIT;                // error 55P03 immediately if locked
SET LOCAL lock_timeout = '2s';               // error after 2 s of waiting
