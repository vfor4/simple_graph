// Reject over-limit requests early, with 429 and a Retry-After header.
@Component
public class RateLimitFilter extends OncePerRequestFilter {
    private final RateLimiter limiter;

    public RateLimitFilter(RateLimiter limiter) { this.limiter = limiter; }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                    FilterChain chain) throws ServletException, IOException {
        String client = req.getHeader("X-API-Key");   // or user id, or IP for anonymous traffic
        Decision d = limiter.check(client);
        if (!d.allowed()) {
            res.setStatus(429);                        // Too Many Requests (RFC 6585)
            res.setHeader("Retry-After", String.valueOf(d.retryAfterSeconds()));
            return;
        }
        chain.doFilter(req, res);
    }
}
