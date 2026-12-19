@Configuration
@EnableAsync                                   // turns on the @Async post-processor
class AsyncConfig { }

@Service
class ReportService {

    @Async                                     // fire and forget
    public void sendReport(long userId) { ... }

    @Async                                     // result available later
    public CompletableFuture<Report> build(long userId) {
        Report report = heavyQuery(userId);
        return CompletableFuture.completedFuture(report);
    }
}

@RestController
class DashboardController {
    @GetMapping("/dashboard")
    Dashboard dashboard() {
        CompletableFuture<Report> sales = reports.build(1);      // both start at once,
        CompletableFuture<Report> stock = reports.build(2);      // on executor threads
        return new Dashboard(sales.join(), stock.join());        // wait for both
    }
}
// Allowed return types: void or Future (declare CompletableFuture for composition).
// An exception in build() surfaces from join()/get(); in sendReport() it is only logged.
