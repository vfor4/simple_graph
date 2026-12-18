Map<String, List<Order>> byCustomer = new HashMap<>();
for (Order order : orders) {
    byCustomer.computeIfAbsent(order.customerId(), id -> new ArrayList<>())
              .add(order);
}

// Same result with streams:
Map<String, List<Order>> grouped = orders.stream()
        .collect(Collectors.groupingBy(Order::customerId));
