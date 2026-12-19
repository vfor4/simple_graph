// 1. URI version: visible, easy to route and cache. The most common choice.
@RequestMapping("/api/v1/orders")  class OrderControllerV1 { ... }
@RequestMapping("/api/v2/orders")  class OrderControllerV2 { ... }

// 2. Header version
@GetMapping(path = "/orders/{id}", headers = "X-API-Version=2")

// 3. Media type version (content negotiation)
@GetMapping(path = "/orders/{id}", produces = "application/vnd.shop.order.v2+json")

// Spring Framework 7 adds first-class API versioning: a version attribute on the mapping,
// resolved from a path segment, header, query parameter or media type configured once.
@GetMapping(path = "/orders/{id}", version = "2")   // [verify: details for your Spring version]

// Rules that avoid most new versions: only ADD optional fields, never rename or remove,
// clients ignore unknown fields. A new version is needed only for breaking changes.
