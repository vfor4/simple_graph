CREATE TABLE orders (
    id          bigserial PRIMARY KEY,                // PK -> unique B-tree index, automatic
    order_no    text UNIQUE,                          // UNIQUE -> index, automatic
    customer_id bigint REFERENCES customers(id)       // FOREIGN KEY -> NO index!
);

// Without an index on orders.customer_id:
//  - SELECT ... WHERE customer_id = ?          -> scans all orders
//  - DELETE FROM customers WHERE id = ?        -> checks orders for references with a full scan
//                                                 (and holds locks longer)
//  - JPA @OneToMany / @ManyToOne joins         -> slow joins

CREATE INDEX idx_orders_customer_id ON orders (customer_id);

// On a busy production table, build without blocking writes:
CREATE INDEX CONCURRENTLY idx_orders_customer_id ON orders (customer_id);
// (slower, cannot run inside a transaction; if it fails it leaves an INVALID index to drop)
