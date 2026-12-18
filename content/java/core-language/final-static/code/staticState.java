@Service
class ReportService {
    private static int generated = 0;     // shared by every instance and thread

    void generate() {
        generated++;                      // data race between request threads
    }
}

// Better: instance state in a singleton bean, made thread-safe
@Service
class SafeReportService {
    private final AtomicInteger generated = new AtomicInteger();

    void generate() {
        generated.incrementAndGet();
    }
}
