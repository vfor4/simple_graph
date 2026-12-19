// 1. A handler in the controller itself is tried first
@RestController
public class PaymentController {
    @ExceptionHandler(PaymentException.class)              // only for this controller
    public ProblemDetail payment(PaymentException ex) { ... }
}

// 2. Then @ControllerAdvice beans, in @Order: the FIRST advice that has ANY matching handler wins
@Order(1) @RestControllerAdvice
public class GenericAdvice {
    @ExceptionHandler(Exception.class) public ProblemDetail any(Exception ex) { ... }  // catches everything
}

@Order(2) @RestControllerAdvice
public class OrderAdvice {
    @ExceptionHandler(OrderNotFoundException.class)       // never reached!
    public ProblemDetail notFound(OrderNotFoundException ex) { ... }
}

// 3. Inside ONE advice, the closest exception type wins (fewest superclass steps):
//    OrderNotFoundException -> notFound() before RuntimeException -> before Exception

// Fix: keep the catch-all in the advice with the LOWEST priority,
// or put specific and generic handlers in the same class.
