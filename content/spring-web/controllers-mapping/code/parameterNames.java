@GetMapping("/orders/{id}")
public OrderDto get(@PathVariable Long id) { ... }      // name taken from the parameter: "id"

// Spring 6.1+ reads parameter names only from the -parameters compiler flag.
// Built without it (e.g. a plain javac or IDE build without the setting):
//   IllegalArgumentException: Name for argument of type [java.lang.Long] not specified,
//   and parameter name information not available via reflection.
//   Ensure that the compiler uses the '-parameters' flag.

// Fixes:
// 1. Spring Boot's Maven/Gradle plugins add -parameters for you: build with them.
// 2. Or name it explicitly, which always works:
public OrderDto get(@PathVariable("id") Long id) { ... }

// Spring 6: trailing slash no longer matches by default
// GET /orders/42/  -> 404 (Spring 5 matched it to /orders/{id})
