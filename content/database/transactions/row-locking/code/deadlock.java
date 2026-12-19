// T1: UPDATE accounts SET ... WHERE id = 1;   locks row 1
// T2: UPDATE accounts SET ... WHERE id = 2;   locks row 2
// T1: UPDATE accounts SET ... WHERE id = 2;   waits for T2
// T2: UPDATE accounts SET ... WHERE id = 1;   waits for T1  -> cycle
// After deadlock_timeout (1 s), PostgreSQL detects it and aborts one:
// ERROR: deadlock detected (SQLSTATE 40P01)

// Fix: lock in a consistent order, e.g. by id
public void transfer(long from, long to, BigDecimal amount) {
    long first = Math.min(from, to), second = Math.max(from, to);
    accounts.findForUpdate(first);
    accounts.findForUpdate(second);
    ...
}
// or in one statement:  SELECT ... WHERE id IN (:a, :b) ORDER BY id FOR UPDATE;

// Also: keep transactions short, and retry on 40P01 (it is safe: the victim was rolled back).
