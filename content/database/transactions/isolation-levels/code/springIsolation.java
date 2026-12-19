@Service
public class OnCallService {

    // Default: Isolation.DEFAULT = the database default = READ COMMITTED in PostgreSQL
    @Transactional
    public void report() { ... }

    @Transactional(isolation = Isolation.SERIALIZABLE)
    public void goOffCall(long doctorId) {
        long onCall = repo.countByOnCallTrue();
        if (onCall < 2) throw new IllegalStateException("last doctor on call");
        repo.setOnCall(doctorId, false);
    }   // concurrent call -> commit fails with SQLSTATE 40001
}

// The caller MUST retry the whole transaction on serialization failures:
@Retryable(retryFor = CannotAcquireLockException.class, maxAttempts = 3,   // Spring Retry
           backoff = @Backoff(delay = 50, multiplier = 2))
public void goOffCallWithRetry(long id) { onCallService.goOffCall(id); }
// Spring translates 40001 to a ConcurrencyFailureException subclass
// (CannotAcquireLockException / PessimisticLockingFailureException, depending on version).
// [verify: exact exception class for 40001 in your Spring version]
// The retry must start a NEW transaction: put @Retryable OUTSIDE the @Transactional method.
