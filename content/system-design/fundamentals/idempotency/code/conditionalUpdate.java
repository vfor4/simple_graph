// Not idempotent: every retry adds the amount again.
jdbc.update("UPDATE accounts SET balance = balance + ? WHERE id = ?", amount, id);

// Idempotent: set an absolute value instead of applying a delta.
jdbc.update("UPDATE orders SET status = 'SHIPPED' WHERE id = ?", orderId);

// Idempotent state transition: only the first call matches the WHERE clause.
int changed = jdbc.update("""
    UPDATE orders SET status = 'PAID', paid_at = now()
    WHERE id = ? AND status = 'PENDING'
    """, orderId);
if (changed == 0) {
    // already paid (or cancelled): a retry does nothing
}
