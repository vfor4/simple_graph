@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(InsufficientFundsException.class)
    ResponseEntity<ProblemDetail> funds(InsufficientFundsException e) {
        ProblemDetail body = ProblemDetail.forStatusAndDetail(HttpStatus.UNPROCESSABLE_ENTITY, e.getMessage());
        body.setProperty("available", e.available().toString());
        return ResponseEntity.unprocessableEntity().body(body);
    }

    @ExceptionHandler(NotFoundException.class)
    ResponseEntity<ProblemDetail> notFound(NotFoundException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage()));
    }
}
