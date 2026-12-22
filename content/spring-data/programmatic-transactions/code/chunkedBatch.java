@Service
public class ImportService {
    private final TransactionTemplate tx;

    public void importAll(List<Row> rows) {
        for (List<Row> chunk : Lists.partition(rows, 500)) {
            try {
                tx.executeWithoutResult(s -> {   // one transaction per chunk
                    chunk.forEach(r -> customers.save(toCustomer(r)));
                });                              // commit: locks released, context cleared
            } catch (DataAccessException e) {
                failed.add(chunk);               // only this chunk is rolled back
            }
        }
    }
}

// With @Transactional this needs a second bean: this.importChunk(...)
// would bypass the proxy. The template has no proxy, so it just works.
