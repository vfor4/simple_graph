public interface AccountRepository extends JpaRepository<Account, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)                         // a locking select: FOR UPDATE (exact clause depends on the dialect)
    @QueryHints(@QueryHint(name = "jakarta.persistence.lock.timeout", value = "2000"))
    @Query("select a from Account a where a.id = :id")
    Optional<Account> findForUpdate(@Param("id") Long id);
}

@Transactional                                                  // the lock needs a transaction
public void withdraw(long id, BigDecimal amount) {
    Account a = accounts.findForUpdate(id).orElseThrow();
    if (a.getBalance().compareTo(amount) < 0) throw new InsufficientFundsException();
    a.setBalance(a.getBalance().subtract(amount));
}   // commit releases the lock

// Optimistic alternative, no lock held: @Version field
// UPDATE account SET balance = ?, version = 8 WHERE id = ? AND version = 7
// 0 rows -> ObjectOptimisticLockingFailureException -> retry or report a conflict
