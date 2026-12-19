// BAD: 10,000 round trips
for (Item i : items) {
    try (PreparedStatement ps = con.prepareStatement("INSERT INTO items(sku, qty) VALUES (?, ?)")) {
        ps.setString(1, i.sku()); ps.setInt(2, i.qty());
        ps.executeUpdate();
    }
}

// GOOD: one statement, batched
con.setAutoCommit(false);
try (PreparedStatement ps = con.prepareStatement("INSERT INTO items(sku, qty) VALUES (?, ?)")) {
    int n = 0;
    for (Item i : items) {
        ps.setString(1, i.sku()); ps.setInt(2, i.qty());
        ps.addBatch();
        if (++n % 1000 == 0) ps.executeBatch();      // send in chunks to bound memory
    }
    ps.executeBatch();
    con.commit();
} catch (SQLException e) {
    con.rollback();
    throw e;
}
// PostgreSQL JDBC: reWriteBatchedInserts=true in the URL rewrites the batch into
// multi-row INSERT ... VALUES (...), (...), ... -> several times faster.
// Hibernate: spring.jpa.properties.hibernate.jdbc.batch_size=50 (and avoid IDENTITY ids,
// which disable insert batching; use a SEQUENCE with allocationSize).
