@Component
class CatalogWarmup implements SmartInitializingSingleton {

    @PostConstruct
    void init() { }                          // 1. right after THIS bean is initialized;
                                             //    no proxy yet, other beans may not exist

    @Override
    public void afterSingletonsInstantiated() { }  // 2. all non-lazy singletons exist

    @EventListener(ContextRefreshedEvent.class)
    void onRefreshed() { }                   // 3. context fully refreshed
                                             //    (also fires again on every refresh)
}

@Component
class DataImport implements ApplicationRunner {   // Spring Boot only
    @Override
    public void run(ApplicationArguments args) { } // 4. after refresh, before the app
}                                                  //    is reported as ready

@Component
class ReadyLog {
    @EventListener(ApplicationReadyEvent.class)    // 5. Spring Boot: ready to serve
    void ready() { }
}
