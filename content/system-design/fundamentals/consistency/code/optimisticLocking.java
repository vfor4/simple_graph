// Lost update: two users read stock = 10, both write stock = 9; one sale is lost.
// Optimistic locking: a version column; an update succeeds only if nobody changed the row.
@Entity
public class Product {
    @Id Long id;
    int stock;
    @Version long version;     // JPA adds "WHERE version = ?" and increments it on update
}

// UPDATE product SET stock = ?, version = version + 1 WHERE id = ? AND version = ?
// 0 rows updated -> Spring throws ObjectOptimisticLockingFailureException.

// Each attempt must run in a NEW transaction with fresh data,
// so the retry loop sits outside the @Transactional method (in another bean).
public void sell(long productId) {
    for (int attempt = 1; ; attempt++) {
        try {
            inventoryTx.sellOnce(productId);       // @Transactional, called through the proxy
            return;
        } catch (ObjectOptimisticLockingFailureException e) {
            if (attempt == 3) throw e;             // give up after 3 conflicts
        }
    }
}

// In InventoryTx:
@Transactional
public void sellOnce(long productId) {
    Product p = products.findById(productId).orElseThrow();
    if (p.stock <= 0) throw new OutOfStockException();
    p.stock -= 1;                                  // version checked at flush/commit
}
