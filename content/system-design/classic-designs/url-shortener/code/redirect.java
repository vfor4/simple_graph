@GetMapping("/{code}")
public ResponseEntity<Void> redirect(@PathVariable String code) {
    // Reads dominate, so look in the cache first (cache-aside), then the database.
    String target = cache.get(code);
    if (target == null) {
        target = links.findTarget(code).orElse(null);
        if (target == null) return ResponseEntity.notFound().build();
        cache.put(code, target, Duration.ofHours(24));
    }
    clicks.recordAsync(code);                     // analytics off the hot path (a queue)

    // 302: the browser asks us every time, so every click can be counted.
    // 301: browsers may cache the redirect, so repeat clicks never reach us.
    return ResponseEntity.status(HttpStatus.FOUND)
            .location(URI.create(target))
            .build();
}
