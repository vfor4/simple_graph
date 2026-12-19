@SpringBootApplication
public class App {
    // Your own bean: the auto-configured one backs off
    @Bean Greeter myGreeter() { return new Greeter("mine"); }
}

// --debug report:
//   GreetingAutoConfiguration#greeter:
//      Did not match:
//         - @ConditionalOnMissingBean (types: acme.Greeter) found beans of type
//           'acme.Greeter' myGreeter

// Switch an auto-configuration off completely:
@SpringBootApplication(exclude = GreetingAutoConfiguration.class)
// or in application.properties:
//   spring.autoconfigure.exclude=acme.GreetingAutoConfiguration
