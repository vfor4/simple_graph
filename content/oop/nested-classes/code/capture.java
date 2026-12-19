void demo(List<Integer> numbers) {
    int total = 0;
    numbers.forEach(n -> total += n);         // compile error: total is not effectively final

    for (int i = 0; i < 3; i++) {
        Runnable r = () -> System.out.println(i);     // compile error: i changes every iteration
    }

    for (int i = 0; i < 3; i++) {
        int copy = i;                          // a new, effectively final variable per iteration
        Runnable r = () -> System.out.println(copy);  // OK
    }

    int sum = numbers.stream().mapToInt(Integer::intValue).sum();   // instead of mutating a capture
}

// Why: the lambda or inner class receives a copy of the value, and may run after
// demo() has returned. If the variable could still change, the copy would be stale.
