// Plain Spring in a main method: nothing closes the context unless you ask
var context = new AnnotationConfigApplicationContext(AppConfig.class);
context.registerShutdownHook();   // close() on JVM shutdown (Ctrl+C, SIGTERM)
// Spring Boot registers this hook for you; web contexts close themselves.

// What close() does:
// 1. publish ContextClosedEvent
// 2. stop Lifecycle beans, highest phase first (each phase waits up to 30 s by default)
// 3. destroy singletons, dependents first:
//    @PreDestroy -> DisposableBean.destroy() -> destroy method (close()/shutdown())
// 4. the context cannot be refreshed or started again

// kill -9 (SIGKILL) skips all of this: no hook runs.
