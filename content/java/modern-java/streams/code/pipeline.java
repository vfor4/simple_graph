Map<String, Long> topCustomers = orders.stream()            // source
        .filter(o -> o.status() == Status.PAID)              // intermediate (lazy)
        .collect(Collectors.groupingBy(Order::customerId,    // terminal: runs everything
                 Collectors.counting()));

List<String> names = people.stream()
        .filter(p -> p.age() >= 18)
        .sorted(Comparator.comparing(Person::lastName).thenComparing(Person::firstName))
        .map(Person::fullName)
        .limit(10)
        .toList();                                           // Java 16, unmodifiable
