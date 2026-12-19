@GetMapping("/users/{id}")  public UserDto byId(@PathVariable String id) { ... }
@GetMapping("/users/me")    public UserDto me(Principal p) { ... }
@GetMapping("/users/**")    public String fallback() { ... }

// GET /users/me   -> me()      : no variables beats one variable
// GET /users/42   -> byId()    : one variable beats a wildcard
// GET /users/a/b  -> fallback()

// Same path + same method -> the application fails at startup:
@GetMapping("/items/{id}")   public Item a(@PathVariable long id) { ... }
@GetMapping("/items/{code}") public Item b(@PathVariable String code) { ... }
// IllegalStateException: Ambiguous mapping. Cannot map 'controller' method ...

// Narrow by other conditions instead:
@GetMapping(path = "/items/{id}", params = "!code")
@GetMapping(path = "/items",      params = "code")      // GET /items?code=ABC
@GetMapping(path = "/report",     produces = "text/csv")
@GetMapping(path = "/report",     produces = "application/json")   // chosen by Accept header
