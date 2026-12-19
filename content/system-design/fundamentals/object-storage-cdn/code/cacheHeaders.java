// Versioned (fingerprinted) URLs can be cached "forever": a new file gets a new URL.
//   /assets/app.3f9a1c.js   /images/42/avatar-v7.webp
@GetMapping("/assets/{name}")
public ResponseEntity<Resource> asset(@PathVariable String name) {
    return ResponseEntity.ok()
            .header(HttpHeaders.CACHE_CONTROL, "public, max-age=31536000, immutable")
            .body(assets.load(name));
}

// Content that changes under the same URL: short TTL, and let caches revalidate.
@GetMapping("/api/products/{id}")
public ResponseEntity<Product> product(@PathVariable long id) {
    Product p = products.get(id);
    return ResponseEntity.ok()
            .cacheControl(CacheControl.maxAge(Duration.ofSeconds(60)).cachePublic())
            .eTag(String.valueOf(p.version()))   // If-None-Match -> 304 Not Modified
            .body(p);
}
// Private files: no public caching; serve through signed URLs that expire.
