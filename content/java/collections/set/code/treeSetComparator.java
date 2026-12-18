record Person(String name, int age) { }

Set<Person> byAge = new TreeSet<>(Comparator.comparingInt(Person::age));
byAge.add(new Person("Ann", 30));
byAge.add(new Person("Bob", 30));   // not added: compare() returns 0, so "duplicate"
byAge.size();                      // 1

Set<Person> fixed = new TreeSet<>(
        Comparator.comparingInt(Person::age).thenComparing(Person::name));
