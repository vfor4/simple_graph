// Fan-out on write (push): when someone posts, add the post id to every
// follower's precomputed feed. Reads are then a single cache lookup.
@KafkaListener(topics = "post-created", groupId = "feed-fanout")
public void onPostCreated(PostCreated e) {
    if (followerCount(e.authorId()) > CELEBRITY_THRESHOLD) return;  // pulled at read time

    for (List<Long> batch : followers.streamInBatches(e.authorId(), 1_000)) {
        redis.executePipelined((RedisCallback<Object>) conn -> {
            for (long followerId : batch) {
                byte[] key = ("feed:" + followerId).getBytes();
                conn.zSetCommands().zAdd(key, e.createdAtMillis(), longBytes(e.postId()));
                conn.zSetCommands().zRemRange(key, 0, -801);   // keep the newest 800 ids
            }
            return null;
        });
    }
}
// Store only ids in the feed; post content, author and counts are loaded
// separately from their own caches ("hydration").
