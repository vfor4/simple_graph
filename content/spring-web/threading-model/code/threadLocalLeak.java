public final class TenantContext {
    private static final ThreadLocal<String> TENANT = new ThreadLocal<>();
    public static void set(String t) { TENANT.set(t); }
    public static String get()       { return TENANT.get(); }
    public static void clear()       { TENANT.remove(); }
}

// BAD: set but never cleared
@Override
public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
    TenantContext.set(req.getHeader("X-Tenant"));
    return true;
}
// Next request on the same pooled thread WITHOUT the header still sees the old tenant
// -> data of tenant A served to tenant B

// GOOD: clear in finally (filter) or afterCompletion (interceptor)
protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
        throws ServletException, IOException {
    TenantContext.set(req.getHeader("X-Tenant"));
    try { chain.doFilter(req, res); }
    finally { TenantContext.clear(); }
}

// Also: @Async / CompletableFuture.supplyAsync run on OTHER threads: the ThreadLocal is empty there
// (use a TaskDecorator to copy it, or pass the value as a parameter)
