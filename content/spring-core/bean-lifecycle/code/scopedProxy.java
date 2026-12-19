@Component
@RequestScope          // = @Scope("request") with proxyMode = ScopedProxyMode.TARGET_CLASS
class RequestContext {
    private String userId;
    void setUserId(String id) { userId = id; }
    String userId() { return userId; }
}

@Service               // singleton, created once at startup, before any request exists
class AuditService {
    private final RequestContext ctx;    // actually a CGLIB proxy

    AuditService(RequestContext ctx) { this.ctx = ctx; }

    void record(String action) {
        // each call is forwarded to the RequestContext of the current HTTP request
        log(ctx.userId() + " did " + action);
    }
}

// With plain @Scope("request") and no proxy, creating AuditService fails at startup:
// there is no current request to take a RequestContext from.
