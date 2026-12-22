// 1. Spring Data: you write only an interface
interface OrderRepository extends JpaRepository<Order, Long> {}
orders.save(order);

// 2. Spring Data's generated implementation (SimpleJpaRepository) calls JPA
entityManager.persist(order);                 // jakarta.persistence API

// 3. Hibernate implements EntityManager: its Session puts the entity
//    in the persistence context and queues an insert action
session.persist(order);                       // no SQL yet (for most id strategies)

// 4. At flush (commit, or before a query), Hibernate writes SQL through JDBC
PreparedStatement ps = connection.prepareStatement(
    "insert into orders (id, status, total) values (?, ?, ?)");
ps.executeUpdate();

// 5. The database. Each layer only adds behavior on top of the one below.
