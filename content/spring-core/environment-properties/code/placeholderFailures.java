@Component
class MailSender {
    @Value("${mail.host}")           // property is missing
    String host;
}
// Plain Spring without a PropertySourcesPlaceholderConfigurer:
//   the lenient default resolver injects the TEXT "${mail.host}" - no error!
// With a PropertySourcesPlaceholderConfigurer (Spring Boot defines one):
//   startup fails: Could not resolve placeholder 'mail.host'

@Configuration
class StrictPlaceholders {
    @Bean
    static PropertySourcesPlaceholderConfigurer placeholders() {  // must be static
        return new PropertySourcesPlaceholderConfigurer();
    }
}

@Component
class Settings {
    @Value("${app.timeout}")
    static int timeout;              // static field: NOT injected, stays 0
}

@Component
class Limits {
    @Value("${limits.max}")          // read once, when the bean is created;
    int max;                         // changing the property later changes nothing
}
