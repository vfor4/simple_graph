// What AbstractApplicationContext.refresh() does, simplified
public void refresh() {
    prepareRefresh();                      // 1. record start time, validate required properties
    obtainFreshBeanFactory();              // 2. the BeanFactory that holds bean definitions
    prepareBeanFactory(beanFactory);       // 3. class loader, Aware support, environment beans

    invokeBeanFactoryPostProcessors(bf);   // 4. BeanFactoryPostProcessors run on DEFINITIONS:
                                           //    ConfigurationClassPostProcessor parses @Configuration,
                                           //    @ComponentScan, @Import, @Bean and conditions here
    registerBeanPostProcessors(bf);        // 5. create the BeanPostProcessors (autowiring, AOP...)

    initMessageSource();                   // 6. i18n
    initApplicationEventMulticaster();     // 7. event dispatching
    onRefresh();                           // 8. subclass hook: Spring Boot creates the web server
    registerListeners();                   // 9. ApplicationListener beans

    finishBeanFactoryInitialization(bf);   // 10. create every non-lazy singleton:
                                           //     constructor, injection, @PostConstruct, proxies
                                           //     then SmartInitializingSingleton callbacks
    finishRefresh();                       // 11. start SmartLifecycle beans (Boot: web server
                                           //     starts accepting requests), then publish
                                           //     ContextRefreshedEvent
}
// Any exception: the singletons created so far are destroyed and startup fails.
