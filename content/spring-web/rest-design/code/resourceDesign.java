// Nouns for resources, HTTP methods for actions
GET    /orders?status=PAID&page=0   200  list (filter, sort, page with query parameters)
GET    /orders/42                   200  one order / 404
POST   /orders                      201  create; Location: /orders/43
PUT    /orders/42                   200/204  replace the whole order (idempotent)
PATCH  /orders/42                   200  change some fields
DELETE /orders/42                   204  delete (idempotent: a second call is still "gone")
GET    /customers/7/orders          200  sub-resource
POST   /orders/42/cancel            200  an action that is not CRUD (state transition)

// Avoid: GET /getOrders, POST /orders/42/delete, GET /orders/42?action=cancel

@PostMapping("/orders")
public ResponseEntity<OrderDto> create(@Valid @RequestBody CreateOrder body, UriComponentsBuilder uri) {
    OrderDto created = service.create(body);
    URI location = uri.path("/orders/{id}").buildAndExpand(created.id()).toUri();
    return ResponseEntity.created(location).body(created);       // 201 + Location
}
