// By default a ThreadPoolTaskExecutor is shut down with shutdownNow():
// running tasks are interrupted and queued tasks are dropped.

// The executor Spring Boot creates for @Async (application.properties):
//   spring.task.execution.shutdown.await-termination=true
//   spring.task.execution.shutdown.await-termination-period=20s

// Your own executor:
@Bean
ThreadPoolTaskExecutor reportExecutor() {
    var executor = new ThreadPoolTaskExecutor();
    executor.setCorePoolSize(4);
    executor.setWaitForTasksToCompleteOnShutdown(true);  // finish running and queued tasks
    executor.setAwaitTerminationSeconds(20);             // but give up after 20 s
    return executor;
}
