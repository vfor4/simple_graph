// Unique ids without a central counter: a Snowflake-style 64-bit id
// | 1 bit unused | 41 bits ms since custom epoch | 10 bits machine | 12 bits sequence |
// -> 4,096 ids per millisecond per machine, roughly time-ordered.
public final class SnowflakeIdGenerator {
    private static final long EPOCH = 1_704_067_200_000L;   // 2024-01-01T00:00:00Z
    private final long machineId;                           // 0..1023, unique per instance
    private long lastMillis = -1, sequence = 0;

    public SnowflakeIdGenerator(long machineId) { this.machineId = machineId; }

    public synchronized long nextId() {
        long now = System.currentTimeMillis();
        if (now < lastMillis) throw new IllegalStateException("clock moved backwards");
        if (now == lastMillis) {
            sequence = (sequence + 1) & 0xFFF;              // 12 bits
            if (sequence == 0) {                            // 4,096 used: wait for next ms
                while ((now = System.currentTimeMillis()) <= lastMillis) { }
            }
        } else {
            sequence = 0;
        }
        lastMillis = now;
        return ((now - EPOCH) << 22) | (machineId << 12) | sequence;
    }
}
