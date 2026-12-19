// Lost update: Ann and Bob both GET order 42, both PUT a change; Bob silently overwrites Ann.

@GetMapping("/orders/{id}")
public ResponseEntity<OrderDto> get(@PathVariable long id) {
    Order o = service.find(id);
    return ResponseEntity.ok().eTag("\"" + o.getVersion() + "\"").body(mapper.toDto(o));
}

@PutMapping("/orders/{id}")
public ResponseEntity<OrderDto> update(@PathVariable long id,
                                       @RequestHeader("If-Match") String ifMatch,
                                       @Valid @RequestBody UpdateOrder body) {
    long expected = Long.parseLong(ifMatch.replace("\"", ""));
    Order o = service.update(id, expected, body);   // throws if version != expected (or JPA @Version)
    return ResponseEntity.ok().eTag("\"" + o.getVersion() + "\"").body(mapper.toDto(o));
}
// version mismatch -> 412 Precondition Failed: the client re-reads and retries

// Read-side bonus: ShallowEtagHeaderFilter / If-None-Match -> 304 Not Modified, no body sent
