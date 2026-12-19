@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = CurrencyValidator.class)
public @interface SupportedCurrency {
    String message() default "unsupported currency";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

public class CurrencyValidator implements ConstraintValidator<SupportedCurrency, String> {
    private final CurrencyRepository currencies;   // Spring injects beans into validators

    public CurrencyValidator(CurrencyRepository currencies) { this.currencies = currencies; }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext ctx) {
        return value == null || currencies.isSupported(value);   // null is @NotNull's job
    }
}

// Class-level constraint for rules across fields:
@ValidDateRange                       // validator checks from <= to
public record Period(LocalDate from, LocalDate to) {}
