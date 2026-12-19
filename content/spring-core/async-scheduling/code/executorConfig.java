@Configuration
@EnableAsync
class AsyncConfig implements AsyncConfigurer {

    @Bean("reportExecutor")
    ThreadPoolTaskExecutor reportExecutor() {
        var executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(4);
        executor.setMaxPoolSize(8);         // only reached when the queue is full
        executor.setQueueCapacity(100);     // bounded: protects memory
        executor.setThreadNamePrefix("report-");
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        return executor;
    }

    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return (ex, method, params) ->      // for exceptions from void @Async methods
            log.error("Async {} failed", method.getName(), ex);
    }
}

@Service
class ExportService {
    @Async("reportExecutor")                // pick an executor by bean name or qualifier
    public void export(long id) { ... }
}

// Which executor does plain @Async use?
//  Spring Framework: a unique TaskExecutor bean, else an Executor bean named
//    "taskExecutor", else SimpleAsyncTaskExecutor (a NEW thread per task, no pool).
//  Spring Boot: its auto-configured "applicationTaskExecutor", a ThreadPoolTaskExecutor
//    (spring.task.execution.pool.core-size=8 by default, unbounded queue),
//    or virtual threads when spring.threads.virtual.enabled=true.
