@Service
public class TransferService {
    private final PlatformTransactionManager tm;

    public void transfer(long from, long to, BigDecimal amount) {
        DefaultTransactionDefinition def = new DefaultTransactionDefinition();
        def.setName("transfer");
        def.setIsolationLevel(TransactionDefinition.ISOLATION_REPEATABLE_READ);

        TransactionStatus status = tm.getTransaction(def);   // begin (or join)
        try {
            accounts.withdraw(from, amount);
            accounts.deposit(to, amount);
        } catch (RuntimeException | Error e) {
            tm.rollback(status);
            throw e;
        }
        tm.commit(status);   // must not be in the try: a failed commit is not rolled back again
    }
}

// Every getTransaction() needs exactly one commit() or rollback();
// otherwise the connection stays bound to the thread and leaks.
