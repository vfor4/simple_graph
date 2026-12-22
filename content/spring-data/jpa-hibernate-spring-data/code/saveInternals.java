// Simplified from Spring Data's SimpleJpaRepository
@Transactional
public <S extends T> S save(S entity) {
    if (entityInformation.isNew(entity)) {   // id == null (or @Version == null)
        entityManager.persist(entity);       // the same instance becomes managed
        return entity;
    } else {
        return entityManager.merge(entity);  // copies state onto a MANAGED copy
    }
}

// Consequence: always use the returned object
Order detached = new Order(42L, "NEW");     // id set by hand, so "not new"
Order managed = orders.save(detached);      // merge: SELECT by id, then INSERT or UPDATE
managed.setStatus("PAID");                  // tracked
detached.setStatus("PAID");                 // ignored: not managed
