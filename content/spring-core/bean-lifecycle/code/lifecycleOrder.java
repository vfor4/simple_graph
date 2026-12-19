class Cache implements BeanNameAware, InitializingBean, DisposableBean {
    Cache()                              { log("1 constructor"); }
    @Autowired void setClock(Clock c)    { log("2 dependencies injected"); }
    public void setBeanName(String name) { log("3 Aware callbacks"); }
    // 4 BeanPostProcessor.postProcessBeforeInitialization
    @PostConstruct void warmUp()         { log("5 @PostConstruct"); }
    public void afterPropertiesSet()     { log("6 InitializingBean.afterPropertiesSet"); }
    void init()                          { log("7 @Bean(initMethod)"); }
    // 8 BeanPostProcessor.postProcessAfterInitialization (AOP proxies are created here)

    @PreDestroy void flush()             { log("D1 @PreDestroy"); }
    public void destroy()                { log("D2 DisposableBean.destroy"); }
    void close()                         { log("D3 @Bean(destroyMethod)"); }
}

@Bean(initMethod = "init", destroyMethod = "close")
Cache cache() { return new Cache(); }

// Output when the context starts and then closes: 1 2 3 4 5 6 7 8, then D1 D2 D3
// In practice use one mechanism: @PostConstruct / @PreDestroy.
