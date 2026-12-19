@Configuration
@EnableScheduling
class SchedulingConfig { }

@Component
class Jobs {

    @Scheduled(fixedRate = 5, timeUnit = TimeUnit.SECONDS)  // every 5 s, measured
    void pollQueue() { ... }                                // from each START

    @Scheduled(fixedDelay = 10_000, initialDelay = 30_000)  // 10 s after each run
    void syncPrices() { ... }                               // ENDS; first run after 30 s

    @Scheduled(cron = "0 0 2 * * MON-FRI", zone = "Asia/Ho_Chi_Minh")
    void nightlyReport() { ... }   // second minute hour day-of-month month day-of-week

    @Scheduled(cron = "${jobs.cleanup.cron}")               // from configuration;
    void cleanup() { ... }                                  // "-" disables the job
}
// Scheduled methods must return void and take no arguments.
// Spring Boot's scheduler has ONE thread by default (spring.task.scheduling.pool.size=1):
// a slow job delays every other job.
