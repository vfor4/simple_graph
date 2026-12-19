@Service class OrderService { }              // bean name: "orderService"
@Service class URLShortener { }              // "URLShortener": first two letters are
                                             // upper case, so the casing is kept
@Service("orders") class OrderFacade { }     // explicit name: "orders"

@Configuration
class ClientConfig {
    @Bean RestClient paymentClient() { ... }               // name = method name
    @Bean({"mainDb", "reportingDb"}) DataSource db() { ... } // a name and an alias
}

// Two scanned classes with the same simple name in different packages:
package com.shop.order;   @Service class Validator { }
package com.shop.user;    @Service class Validator { }
// Startup fails: ConflictingBeanDefinitionException,
// both want the default name "validator". Give one an explicit name.
