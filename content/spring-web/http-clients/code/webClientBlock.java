// In a Spring MVC app (servlet threads), block() works but buys nothing over RestClient:
ProductDto p = webClient.get().uri("/products/{sku}", sku)
                        .retrieve().bodyToMono(ProductDto.class)
                        .block(Duration.ofSeconds(3));     // always give block a timeout

// In a WebFlux app, a handler runs on a few event-loop threads (one per CPU core):
@GetMapping("/products/{sku}")
public ProductDto get(@PathVariable String sku) {
    return webClient.get().uri("/products/{sku}", sku)
                    .retrieve().bodyToMono(ProductDto.class)
                    .block();
}
// IllegalStateException: block()/blockFirst()/blockLast() are blocking,
// which is not supported in thread reactor-http-nio-3
// (and blocking an event loop would stall every other request on it)

// Reactive: return the Mono and let the framework subscribe
@GetMapping("/products/{sku}")
public Mono<ProductDto> get(@PathVariable String sku) {
    return webClient.get().uri("/products/{sku}", sku).retrieve().bodyToMono(ProductDto.class);
}
