// Read path (hybrid): precomputed feed + recent posts of followed celebrities.
public List<PostView> feed(long userId, long beforeMillis, int limit) {
    // 1. Ids pushed into this user's feed (fan-out on write).
    Set<TypedTuple<Long>> pushed = redis.opsForZSet().reverseRangeByScoreWithScores(
            "feed:" + userId, 0, beforeMillis - 1, 0, limit);

    // 2. Celebrities were skipped at write time: pull their recent posts now.
    List<PostRef> pulled = celebrityPosts.recent(follows.celebritiesOf(userId),
            beforeMillis, limit);

    // 3. Merge by time (or by a ranking score), take one page.
    List<PostRef> page = merge(pushed, pulled).stream()
            .sorted(Comparator.comparingLong(PostRef::createdAtMillis).reversed())
            .limit(limit)
            .toList();

    // 4. Hydrate: fetch post bodies, authors and like counts in bulk from caches.
    return hydrator.load(page);
}
// The next page uses the last item's timestamp as the cursor (beforeMillis).
