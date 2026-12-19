// The servlet thread is released while the result is computed elsewhere;
// the HTTP connection stays open until the result is ready.

@GetMapping("/quote")
public CompletableFuture<Quote> quote() {
    return pricingClient.fetchAsync();             // completes on another thread
}

@GetMapping("/jobs/{id}/result")
public DeferredResult<JobResult> waitForJob(@PathVariable String id) {
    DeferredResult<JobResult> result = new DeferredResult<>(30_000L);   // timeout
    result.onTimeout(() -> result.setErrorResult(ResponseEntity.status(204).build()));
    jobs.onComplete(id, result::setResult);        // set later from a listener (long polling)
    return result;
}

// Default async timeout: spring.mvc.async.request-timeout
// Filters and interceptors run again on the async dispatch (OncePerRequestFilter handles it)
