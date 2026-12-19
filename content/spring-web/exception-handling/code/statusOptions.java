// A. @ResponseStatus on the exception class: simple, but ties the domain to HTTP
@ResponseStatus(HttpStatus.NOT_FOUND)
public class ProductNotFoundException extends RuntimeException { ... }

// B. ResponseStatusException: quick, no custom class
throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product " + id + " not found");

// C. ErrorResponseException: carries a full ProblemDetail
public class OutOfStockException extends ErrorResponseException {
    public OutOfStockException(String sku) {
        super(HttpStatus.CONFLICT, ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, sku + " out of stock"), null);
    }
}

// D. Domain exception + @ExceptionHandler in an advice (best for larger apps):
//    services stay HTTP-free, the mapping lives in one place.

// Exceptions thrown in a Filter (before DispatcherServlet) reach NONE of these:
// they go to the container -> Spring Boot's /error (BasicErrorController).
