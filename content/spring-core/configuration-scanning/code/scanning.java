package com.shop;                        // the main class sits in the root package

@SpringBootApplication                   // = @SpringBootConfiguration
public class ShopApplication { }         //   + @EnableAutoConfiguration
                                         //   + @ComponentScan (this package and below)

package com.shop.order;
@Service class OrderService { }          // found: below com.shop

package com.shop.order;
@Repository class OrderRepository { }    // found; also gets exception translation

package com.payments;                    // NOT below com.shop
@Service class PaymentClient { }         // never registered -> NoSuchBeanDefinitionException

// Plain Spring: choose the packages and filters yourself
@Configuration
@ComponentScan(
    basePackages = "com.shop",
    includeFilters = @Filter(type = FilterType.REGEX, pattern = ".*Stub"),
    excludeFilters = @Filter(Deprecated.class))   // annotation filter is the default type
class AppConfig { }
