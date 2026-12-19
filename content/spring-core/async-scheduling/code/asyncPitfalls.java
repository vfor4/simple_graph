@Service
class SignupService {

    public void register(User user) {
        save(user);
        sendWelcome(user);          // call through "this": NOT async, runs inline
    }

    @Async
    public void sendWelcome(User user) { ... }
}
// Fix: move sendWelcome to another bean and call it through the injected proxy.

@Service
class OrderService {
    @Transactional
    public void place(Order order) {
        repository.save(order);
        audit.recordAsync(order);   // runs on another thread:
    }                               // - NOT in this transaction (may see no order yet)
}                                   // - no SecurityContext, no MDC logging context

@Component
class Startup {
    @PostConstruct
    void init() { warmUp(); }       // @Async on warmUp() is ignored: no proxy yet

    @Async
    public void warmUp() { ... }
}

@Component
class Report {
    @Scheduled(fixedRate = 60_000)
    void hourly() { ... }           // runs on EVERY instance of the application:
}                                   // 3 pods = 3 runs. Use a lock (e.g. ShedLock) or Quartz.
