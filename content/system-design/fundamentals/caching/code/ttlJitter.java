// Entries written at the same time (e.g. a cache warm-up after a deploy)
// all expire at the same moment and hit the database together.
Duration ttl = Duration.ofMinutes(10);                 // every key: exactly 10 min

// Add random jitter so expirations spread out over time.
long jitterSeconds = ThreadLocalRandom.current().nextLong(0, 120);
Duration jittered = Duration.ofMinutes(10).plusSeconds(jitterSeconds);  // 10–12 min
redis.opsForValue().set(key, value, jittered);
