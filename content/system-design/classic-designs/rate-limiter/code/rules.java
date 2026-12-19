// Limits are configuration, not code: rules are loaded from a config store and
// cached in each limiter instance, so they can change without a deploy.
public record RateLimitRule(
        String endpoint,        // "POST /api/login"
        String keyType,         // "ip" | "user" | "apiKey"
        String tier,            // "free" | "pro" | "*"
        int limit,              // 5
        Duration window) { }    // 1 minute

// Example rule set:
//   POST /api/login      ip      *     5   / 1 min   (brute-force protection)
//   GET  /api/**         apiKey  free  100 / 1 min
//   GET  /api/**         apiKey  pro   10000 / 1 min
//   *                    global  *     50000 / 1 s   (protect the service itself)

public Decision check(HttpServletRequest req, Principal user) {
    for (RateLimitRule rule : rules.matching(req, user)) {   // most specific first
        String key = rule.endpoint() + ":" + identity(rule.keyType(), req, user);
        if (!limiter.allow(key, rule.limit(), (int) rule.window().toSeconds()))
            return Decision.reject(rule);
    }
    return Decision.allow();
}
