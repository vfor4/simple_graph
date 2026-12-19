// A library's auto-configuration
@AutoConfiguration
@ConditionalOnClass(Greeter.class)                  // only if the library is on the classpath
public class GreetingAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean                       // back off if the app defines its own Greeter
    @ConditionalOnProperty(prefix = "acme.greeting", name = "enabled",
                           havingValue = "true", matchIfMissing = true)
    public Greeter greeter() { return new Greeter("default"); }
}

// Registered in the library jar, one class name per line:
// META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
//   acme.GreetingAutoConfiguration

// Run the app with --debug to print the conditions report:
//   GreetingAutoConfiguration#greeter matched:
//      - @ConditionalOnProperty (acme.greeting.enabled=true) matched
//      - @ConditionalOnMissingBean (types: acme.Greeter) did not find any beans
