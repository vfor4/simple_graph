// What REST gets from HTTP for free: caching of GETs by browsers, proxies and CDNs.
@GetMapping("/products/{id}")
ResponseEntity<ProductDto> product(@PathVariable long id) {
    ProductDto product = catalog.find(id);
    return ResponseEntity.ok()
            .cacheControl(CacheControl.maxAge(Duration.ofMinutes(5)).cachePublic())
            .eTag(product.version())                  // later: If-None-Match → 304, no body
            .body(product);
}

// gRPC calls are all HTTP POSTs to /package.Service/Method, which HTTP caches do not cache.
// Caching RPC results is your own code's job (or a cache in front that understands the method).
