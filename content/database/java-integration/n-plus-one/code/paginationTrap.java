// JOIN FETCH of a COLLECTION with pagination:
@Query("select o from Order o join fetch o.lines")
Page<Order> findAllWithLines(Pageable pageable);

// Hibernate 6 warning:
// HHH90003004: firstResult/maxResults specified with collection fetch; applying in memory
// -> it loads ALL orders with ALL lines, then pages in Java. Fine in tests, fatal in production.
// (hibernate.query.fail_on_pagination_over_collection_fetch=true turns it into an error)

// Fix: page the ids first, then fetch the collection for those ids
@Query("select o.id from Order o order by o.createdAt desc")
Page<Long> findPageIds(Pageable pageable);

@Query("select distinct o from Order o join fetch o.lines where o.id in :ids")
List<Order> findWithLines(@Param("ids") List<Long> ids);

// Or simply use @BatchSize / default_batch_fetch_size on the collection.

// Also: fetching TWO bags (Lists) at once fails with MultipleBagFetchException,
// and two collections joined multiply rows (cartesian product). Fetch one, batch the other.
