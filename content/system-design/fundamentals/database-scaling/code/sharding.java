// Sharding: each shard is a separate database holding a subset of the rows.
// The shard key decides where a row lives; choose one that most queries include.
public class ShardRouter {
    private final List<DataSource> shards;

    public ShardRouter(List<DataSource> shards) { this.shards = shards; }

    // All of one user's data lives on one shard, so per-user queries hit one database.
    public DataSource forUser(long userId) {
        int shard = Math.floorMod(Long.hashCode(userId), shards.size());
        return shards.get(shard);
    }
}
// hash % N is simple, but changing N moves almost every row. Real systems use
// many logical shards mapped to fewer physical servers (move whole logical shards),
// a lookup directory, or consistent hashing, so resharding moves only some data.
