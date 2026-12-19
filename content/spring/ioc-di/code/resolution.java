public interface Notifier { void send(String message); }

@Configuration
class NotifierConfig {
    @Bean @Order(2) Notifier email() { return new EmailNotifier(); }
    @Bean @Order(1) Notifier sms()   { return new SmsNotifier(); }
}

@Service
class AlertService {
    AlertService(
        @Qualifier("sms") Notifier urgent,   // pick one bean by qualifier (here: the bean name)
        List<Notifier> all                   // or take all of them, sorted by @Order: [sms, email]
    ) { /* ... */ }
}

// Two beans of type Notifier and no hint:
context.getBean(Notifier.class);   // NoUniqueBeanDefinitionException

// Other ways to choose:
//   @Primary on one bean:   it wins when nothing else decides
//   @Fallback (Spring 6.2): the other candidates win
//   Parameter name "sms":   matched against bean names as a last resort
//                           (needs the -parameters compiler flag)
