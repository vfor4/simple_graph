@Configuration
@PropertySource("classpath:/payment.properties")        // adds a source to the Environment
@PropertySource("file:${config.dir}/secrets.properties") // placeholders resolve against
class PaymentConfig {                                     // sources already registered

    @Bean
    PaymentClient paymentClient(@Value("${payment.url}") String url) {
        return new PaymentClient(url);
    }
}

// Limits:
// - @PropertySource cannot load YAML files (Spring Boot docs); use .properties.
// - Its sources are added while the context refreshes, too late for
//   logging.* and spring.main.* in Spring Boot.
// - In Spring Boot, prefer application.properties / spring.config.import.
