@Entity
public class Order {
    @Id Long id;
    @ManyToOne(fetch = FetchType.LAZY) Customer customer;
    @OneToMany(mappedBy = "order") List<OrderLine> lines;      // LAZY by default
}

@Transactional(readOnly = true)
public List<OrderView> recentOrders() {
    List<Order> orders = repo.findTop50ByOrderByCreatedAtDesc();           // 1 query
    return orders.stream()
                 .map(o -> new OrderView(o.getId(),
                                         o.getCustomer().getName(),        // +1 query per order
                                         o.getLines().size()))             // +1 query per order
                 .toList();
}
// SQL log:
//   select ... from orders order by created_at desc limit 50
//   select ... from customers where id=?      x 50 (fewer if customers repeat)
//   select ... from order_lines where order_id=?   x 50
// = 101 queries for one page. Each is fast; together they cost a network round trip each.
