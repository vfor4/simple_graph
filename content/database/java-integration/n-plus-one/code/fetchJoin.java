// 1. JOIN FETCH: load the association in the same query
@Query("select o from Order o join fetch o.customer where o.createdAt > :since")
List<Order> findWithCustomer(@Param("since") Instant since);

// 2. @EntityGraph: same effect, declared on a repository method
@EntityGraph(attributePaths = {"customer", "lines"})
List<Order> findTop50ByOrderByCreatedAtDesc();

// 3. Batch fetching: keep lazy loading, but load in groups with IN (...)
@OneToMany(mappedBy = "order")
@BatchSize(size = 50)
List<OrderLine> lines;
// or globally: spring.jpa.properties.hibernate.default_batch_fetch_size=50
// -> select ... from order_lines where order_id in (?, ?, ... 50 ids)   : 1 query instead of 50

// 4. DTO projection: select only what the page needs, no entities, no lazy loading at all
@Query("""
       select new com.shop.OrderView(o.id, c.name, size(o.lines))
       from Order o join o.customer c
       order by o.createdAt desc limit 50
       """)
List<OrderView> recentOrderViews();
