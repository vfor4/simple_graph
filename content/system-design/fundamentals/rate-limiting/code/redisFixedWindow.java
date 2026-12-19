// Shared limit across many API servers: one counter per client per window in Redis.
// INCR and EXPIRE run in one Lua script, so they are atomic.
private static final RedisScript<Long> SCRIPT = RedisScript.of("""
        local count = redis.call('INCR', KEYS[1])
        if count == 1 then
          redis.call('EXPIRE', KEYS[1], ARGV[1])
        end
        return count
        """, Long.class);

public boolean allow(String clientId, int limit, int windowSeconds) {
    long window = Instant.now().getEpochSecond() / windowSeconds;
    String key = "rl:" + clientId + ":" + window;     // e.g. rl:api-key-42:28531200
    Long count = redis.execute(SCRIPT, List.of(key), String.valueOf(windowSeconds));
    return count != null && count <= limit;
}
// Limitation: up to 2x the limit can pass around a window boundary
// (end of one window + start of the next). Sliding window counters fix this.
