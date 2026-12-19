// Default: retrieve() throws
//   4xx -> HttpClientErrorException (e.g. HttpClientErrorException.NotFound)
//   5xx -> HttpServerErrorException
//   connect/read timeout, refused -> ResourceAccessException (wraps the IOException)

public Optional<ProductDto> find(String sku) {
    try {
        return Optional.of(client.get().uri("/products/{sku}", sku)
                                 .retrieve()
                                 .body(ProductDto.class));
    } catch (HttpClientErrorException.NotFound e) {
        return Optional.empty();                 // 404 is a normal answer here, not an error
    }
}
// Do NOT silence 404 with an empty onStatus handler: the error body (e.g. a ProblemDetail)
// would then be deserialized into a ProductDto full of nulls.

// Map remote failures to your own exceptions so they do not leak as 500s with remote details
client.get().uri("/stock/{sku}", sku)
      .retrieve()
      .onStatus(HttpStatusCode::is5xxServerError, (req, res) -> {
          throw new InventoryUnavailableException(res.getStatusCode());
      })
      .body(StockDto.class);

// Retry only what is safe: idempotent requests, on timeouts / 502 / 503 / 504,
// with backoff and a limit (Spring Retry, Resilience4j, or Spring Framework 7's @Retryable).
// Never blindly retry a POST that charges money without an idempotency key.
