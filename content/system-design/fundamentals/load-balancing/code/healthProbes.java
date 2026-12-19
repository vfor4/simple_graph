// Spring Boot Actuator exposes health endpoints for load balancers and Kubernetes:
//   /actuator/health/liveness   -> is the process alive? (if not: restart it)
//   /actuator/health/readiness  -> can it take traffic now? (if not: stop routing to it)
//
// application.properties
//   management.endpoint.health.probes.enabled=true
//   server.shutdown=graceful                       # finish in-flight requests on SIGTERM
//   spring.lifecycle.timeout-per-shutdown-phase=30s

// Mark the instance as not ready while it warms up a cache, without killing it.
@Component
class CacheWarmer {
    private final ApplicationEventPublisher events;
    CacheWarmer(ApplicationEventPublisher events) { this.events = events; }

    @EventListener(ApplicationReadyEvent.class)
    void warmUp() {
        AvailabilityChangeEvent.publish(events, this, ReadinessState.REFUSING_TRAFFIC);
        loadHotData();
        AvailabilityChangeEvent.publish(events, this, ReadinessState.ACCEPTING_TRAFFIC);
    }
}
