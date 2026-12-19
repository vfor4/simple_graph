// RFC 9457 "Problem Details for HTTP APIs" (replaces RFC 7807)
// Content-Type: application/problem+json
{
  "type": "https://api.shop.com/problems/out-of-stock",   // URI identifying the problem type
  "title": "Out of stock",                                // short, same for every occurrence
  "status": 409,
  "detail": "Only 2 items of SKU-42 left",                 // this occurrence
  "instance": "/orders",                                   // the request path
  "sku": "SKU-42"                                          // extension members
}

// Spring Boot: render Spring MVC's own errors as ProblemDetail
//   spring.mvc.problemdetails.enabled=true

// Field errors for a validation failure, added in the handler:
@Override
protected ResponseEntity<Object> handleMethodArgumentNotValid(
        MethodArgumentNotValidException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
    ProblemDetail pd = ex.getBody();                       // already a 400 ProblemDetail
    pd.setProperty("errors", ex.getBindingResult().getFieldErrors().stream()
            .map(e -> Map.of("field", e.getField(), "message", e.getDefaultMessage()))
            .toList());
    return ResponseEntity.badRequest().body(pd);
}
