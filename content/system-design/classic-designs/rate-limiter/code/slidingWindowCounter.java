// Sliding window counter (the approximation Cloudflare described):
// estimated = current window count + previous window count * overlap of previous window.
// Two counters per client, updated atomically in one Lua script.
private static final RedisScript<Long> SCRIPT = RedisScript.of("""
        local limit  = tonumber(ARGV[1])
        local window = tonumber(ARGV[2])          -- seconds
        local now    = tonumber(ARGV[3])          -- seconds, with fraction
        local cur    = math.floor(now / window)
        local curKey  = KEYS[1] .. ':' .. cur
        local prevKey = KEYS[1] .. ':' .. (cur - 1)

        local prev  = tonumber(redis.call('GET', prevKey) or '0')
        local count = tonumber(redis.call('GET', curKey) or '0')
        local overlap = 1 - ((now % window) / window)
        if count + prev * overlap >= limit then
          return 0                                 -- reject
        end
        redis.call('INCR', curKey)
        redis.call('EXPIRE', curKey, window * 2)
        return 1                                   -- allow
        """, Long.class);

public boolean allow(String clientKey, int limit, int windowSeconds) {
    double now = System.currentTimeMillis() / 1000.0;
    Long ok = redis.execute(SCRIPT, List.of("rl:" + clientKey),
            String.valueOf(limit), String.valueOf(windowSeconds), String.valueOf(now));
    return ok != null && ok == 1;
}
