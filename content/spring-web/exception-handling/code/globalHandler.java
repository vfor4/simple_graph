// Domain exceptions say WHAT happened, not which HTTP code to use
public class OrderNotFoundException extends RuntimeException {
    public OrderNotFoundException(long id) { super("Order " + id + " not found"); }
}

@RestControllerAdvice                       // = @ControllerAdvice + @ResponseBody
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {
    // the base class already maps Spring MVC's exceptions (400, 404, 405, 415, ...) to ProblemDetail

    @ExceptionHandler(OrderNotFoundException.class)
    public ProblemDetail notFound(OrderNotFoundException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(InsufficientStockException.class)
    public ProblemDetail conflict(InsufficientStockException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
        pd.setProperty("sku", ex.sku());
        return pd;
    }

    @ExceptionHandler(Exception.class)      // last resort: log it, hide the details
    public ProblemDetail unexpected(Exception ex) {
        log.error("Unhandled error", ex);
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR, "Unexpected error");
    }
}
