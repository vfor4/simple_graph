// What happens when Kubernetes, Ctrl+C or `kill` sends SIGTERM to a Spring Boot app:
//
// 1. The JVM runs its shutdown hooks; Spring Boot's hook calls context.close().
// 2. ContextClosedEvent is published; readiness becomes REFUSING_TRAFFIC.
// 3. Lifecycle beans stop in phase order, each phase waiting at most
//    spring.lifecycle.timeout-per-shutdown-phase:
//    - the web server stops accepting new requests
//      (Tomcat, Jetty and Reactor Netty at the network layer; Undertow answers 503)
//    - requests already in progress run to completion
//    - message listener containers and your own SmartLifecycle beans stop
// 4. Singletons are destroyed: @PreDestroy methods run, executors shut down,
//    the connection pool closes.
// 5. The JVM exits.
//
// Requests still running when the phase timeout ends are cut off.
// kill -9 (SIGKILL) skips every step: no hook runs at all.
