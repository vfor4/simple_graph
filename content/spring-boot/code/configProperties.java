// application.yml
//   shop:
//     payment:
//       timeout: 5s
//       retries: 3

@ConfigurationProperties(prefix = "shop.payment")
@Validated
public record PaymentProperties(
        @NotNull Duration timeout,      // "5s" converted to a Duration
        @Min(0) int retries) { }

@SpringBootApplication
@ConfigurationPropertiesScan            // or @EnableConfigurationProperties(PaymentProperties.class)
public class App { }

// Relaxed binding: SHOP_PAYMENT_RETRIES=5 (environment variable) or
// --shop.payment.retries=5 (command line) override the file.

// @Value, for comparison: one value at a time, no validation, but supports SpEL
@Value("${shop.payment.retries:3}") int retries;
