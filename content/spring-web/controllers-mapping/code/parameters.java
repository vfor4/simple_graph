@GetMapping("/users/{id}/orders")
public List<OrderDto> orders(
        @PathVariable long id,                                   // part of the path: identifies the resource
        @RequestParam(required = false) OrderStatus status,      // ?status=PAID   filter, optional
        @RequestParam(defaultValue = "20") int size,             // ?size=50       default when missing
        @RequestParam List<String> tag,                          // ?tag=a&tag=b   (required!)
        @RequestHeader("X-Tenant") String tenant,                // header
        @CookieValue(name = "lang", required = false) String lang) { ... }

// Binding a group of query parameters to an object (no annotation needed):
public record OrderFilter(OrderStatus status, LocalDate from, LocalDate to) {}

@GetMapping("/orders")
public Page<OrderDto> search(OrderFilter filter, Pageable pageable) { ... }   // ?status=PAID&from=2026-01-01

// What the client gets when binding fails:
// missing required @RequestParam      -> 400 MissingServletRequestParameterException
// ?size=abc (not an int)              -> 400 MethodArgumentTypeMismatchException
// /users/abc/orders (id is long)      -> 400 MethodArgumentTypeMismatchException
// invalid JSON in @RequestBody        -> 400 HttpMessageNotReadableException
