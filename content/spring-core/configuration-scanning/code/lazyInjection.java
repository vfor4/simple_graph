// @Lazy on an injection point injects a proxy; the real bean is created on first call
@Service
class InvoiceService {
    private final PdfRenderer renderer;   // expensive to create, rarely used

    InvoiceService(@Lazy PdfRenderer renderer) {
        this.renderer = renderer;         // a lazy-resolution proxy, not the bean yet
    }
}

// A non-lazy singleton that needs a @Lazy bean forces it to be created at startup:
@Bean @Lazy ReportEngine reportEngine() { ... }

@Service
class Dashboard {
    Dashboard(ReportEngine engine) { }    // ReportEngine is created at startup anyway
}
