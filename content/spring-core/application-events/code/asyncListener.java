@Configuration
@EnableAsync
class AsyncConfig { }

@Component
class SearchIndexer {

    @Async                         // runs on an executor thread; publisher does not wait
    @EventListener
    void index(ProductUpdated event) {
        searchClient.index(event.productId());
    }
}
// Limits of async listeners (reference docs):
// - an exception is NOT propagated to the publisher
//   (void methods: see AsyncUncaughtExceptionHandler)
// - returning a value does NOT publish a follow-up event;
//   inject ApplicationEventPublisher and publish it yourself
// - ThreadLocals (security context, MDC logging, transaction) are not carried over

// Alternative: make ALL listeners asynchronous
@Bean
ApplicationEventMulticaster applicationEventMulticaster(TaskExecutor executor) {
    var multicaster = new SimpleApplicationEventMulticaster();
    multicaster.setTaskExecutor(executor);
    multicaster.setErrorHandler(t -> log.error("Listener failed", t));
    return multicaster;            // the bean name must be "applicationEventMulticaster"
}
