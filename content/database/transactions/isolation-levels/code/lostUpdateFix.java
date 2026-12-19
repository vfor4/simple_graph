// Lost update in READ COMMITTED (read in Java, write back)
Product p = repo.findById(id).orElseThrow();   // stock = 10, the other request reads 10 too
p.setStock(p.getStock() - 1);                    // both write 9
repo.save(p);

// Fix 1: let the database do the arithmetic, atomically (row lock during UPDATE)
UPDATE products SET stock = stock - 1 WHERE id = :id AND stock > 0;   // check rows affected

// Fix 2: optimistic locking (JPA @Version): UPDATE ... WHERE id = ? AND version = ?
@Entity class Product { @Version long version; ... }       // 0 rows -> OptimisticLockException

// Fix 3: pessimistic lock: SELECT ... FOR UPDATE, the second reader waits (see row locking)

// Fix 4: REPEATABLE READ: the second writer fails with 40001 and retries
