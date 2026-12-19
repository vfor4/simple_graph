// Spring Boot's ready-made conditions
@AutoConfiguration
@ConditionalOnClass(RedisConnectionFactory.class)     // a library is on the classpath
class RedisCacheAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean                         // back off if the user defined one
    RedisCacheManager cacheManager(RedisConnectionFactory factory) { ... }
}

@Configuration
class FeatureConfig {

    @Bean
    @ConditionalOnProperty(name = "features.new-checkout.enabled", havingValue = "true")
    CheckoutFlow newCheckout() { return new NewCheckoutFlow(); }

    @Bean
    @ConditionalOnProperty(name = "features.new-checkout.enabled",
                           havingValue = "false", matchIfMissing = true)
    CheckoutFlow oldCheckout() { return new OldCheckoutFlow(); }
}
// Without havingValue, the property matches when it exists and is not "false".
// matchIfMissing defaults to false: a missing property means no bean.
