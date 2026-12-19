// Constraints directly on controller parameters (Spring 6.1+: built-in method validation)
@GetMapping("/products")
public List<ProductDto> list(@RequestParam @Min(1) @Max(100) int size,
                             @RequestParam @NotBlank String category) { ... }
// violation -> HandlerMethodValidationException -> 400

// If the CLASS is annotated with @Validated, AOP method validation is used instead:
@Validated
@RestController
public class LegacyController {
    @GetMapping("/legacy")
    public String get(@RequestParam @Min(1) int size) { ... }
}
// violation -> jakarta.validation.ConstraintViolationException
// -> NOT mapped by Spring MVC: 500 unless you add an @ExceptionHandler for it

// Method validation in a service bean (any layer):
@Validated
@Service
public class TransferService {
    public void transfer(@NotNull String from, @NotNull String to, @Positive BigDecimal amount) { ... }
}
// call through the proxy with amount = -5 -> ConstraintViolationException
