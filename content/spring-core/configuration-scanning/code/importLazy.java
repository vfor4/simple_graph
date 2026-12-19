@Configuration
@Import({DataConfig.class, AuditService.class})   // config classes or plain components,
class AppConfig { }                               // without scanning their packages

@Configuration
class DataConfig {

    @Bean @Lazy                      // created on first use, not at startup
    ReportEngine reportEngine() { return new ReportEngine(); }

    @Bean @DependsOn("flyway")       // create "flyway" first (and destroy it after)
    CacheWarmer cacheWarmer(ProductRepository repo) { return new CacheWarmer(repo); }

    @Bean                            // public close() or shutdown() is called
    HikariDataSource dataSource() {  // automatically when the context closes
        return new HikariDataSource();
    }

    @Bean(destroyMethod = "")        // turn that inference off, for an object
    ExecutorService sharedPool() {   // whose lifecycle someone else owns
        return SharedPools.main();
    }
}
