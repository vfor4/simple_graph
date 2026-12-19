@RestController                      // ONE instance (singleton) shared by all request threads
public class ReportController {

    private String currentUser;      // BAD: shared mutable state
    private final SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd");  // BAD: not thread-safe
    private int requestCount;        // BAD: lost updates (count++ is not atomic)

    @GetMapping("/report")
    public Report report(Principal principal) {
        currentUser = principal.getName();      // thread A sets "ann"
        requestCount++;
        return service.build(currentUser);      // thread B set "bob" in between: Ann sees Bob's report
    }
}

// GOOD: keep request data in local variables and parameters
@GetMapping("/report")
public Report report(Principal principal) {
    String user = principal.getName();          // on this thread's stack
    counter.increment();                        // a LongAdder / Micrometer counter
    return service.build(user, DateTimeFormatter.ISO_LOCAL_DATE);   // immutable, thread-safe
}
