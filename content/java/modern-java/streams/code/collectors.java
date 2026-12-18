// toMap throws IllegalStateException on duplicate keys unless you merge:
Map<String, Integer> stock = items.stream()
        .collect(Collectors.toMap(Item::sku, Item::qty, Integer::sum));

// Partition into two groups
Map<Boolean, List<Order>> bigAndSmall = orders.stream()
        .collect(Collectors.partitioningBy(o -> o.total().compareTo(LIMIT) > 0));

// Summary statistics without boxing
IntSummaryStatistics stats = orders.stream().mapToInt(Order::itemCount).summaryStatistics();

// flatMap: one-to-many
List<String> allTags = posts.stream().flatMap(p -> p.tags().stream()).distinct().toList();
