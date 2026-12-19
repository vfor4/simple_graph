// Pessimistic locking: lock the row while reading it; other writers wait.
public interface AccountRepository extends JpaRepository<Account, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)            // SELECT ... FOR UPDATE
    @Query("select a from Account a where a.id = :id")
    Optional<Account> findForUpdate(@Param("id") long id);
}

@Transactional
public void transfer(long fromId, long toId, BigDecimal amount) {
    // Lock in a fixed order (lowest id first) so two opposite transfers cannot deadlock.
    long first = Math.min(fromId, toId), second = Math.max(fromId, toId);
    Account a = accounts.findForUpdate(first).orElseThrow();
    Account b = accounts.findForUpdate(second).orElseThrow();
    Account from = a.getId() == fromId ? a : b;
    Account to   = a.getId() == fromId ? b : a;
    from.withdraw(amount);
    to.deposit(amount);
}   // locks are released at commit

// Simplest of all, when it fits: a single conditional update.
// UPDATE product SET stock = stock - 1 WHERE id = ? AND stock > 0
