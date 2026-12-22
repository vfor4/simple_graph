@Service
class ReportService {
    private final TransactionTemplate readOnlySerializableTx;   // readOnly + SERIALIZABLE

    public Report build() {
        return readOnlySerializableTx.execute(s -> reports.compute());
    }
}

// Called on its own: a new read-only, SERIALIZABLE transaction.
// Called inside another transaction, REQUIRED joins it:
tx.execute(s -> {                        // read-write, default isolation
    orders.save(order);
    return reportService.build();        // readOnly and SERIALIZABLE silently IGNORED
});

// Make mismatches fail fast instead of being ignored:
transactionManager.setValidateExistingTransaction(true);
// now a different isolation level (or read-write joining read-only) throws
