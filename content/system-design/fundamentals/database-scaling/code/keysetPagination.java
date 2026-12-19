// OFFSET pagination: the database still reads and throws away all skipped rows,
// so page 10,000 is slow, and rows inserted meanwhile shift pages (duplicates/skips).
List<Order> page = jdbc.query("""
        SELECT * FROM orders ORDER BY created_at DESC, id DESC
        LIMIT 20 OFFSET ?
        """, mapper, pageNumber * 20);

// Keyset (cursor) pagination: continue after the last row the client saw.
// With an index on (created_at, id) every page costs the same.
List<Order> next = jdbc.query("""
        SELECT * FROM orders
        WHERE (created_at, id) < (?, ?)
        ORDER BY created_at DESC, id DESC
        LIMIT 20
        """, mapper, lastCreatedAt, lastId);
// The API returns an opaque cursor encoding (lastCreatedAt, lastId) for the next call.
