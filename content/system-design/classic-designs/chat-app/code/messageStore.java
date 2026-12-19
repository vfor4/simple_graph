// Messages are ordered by a per-conversation sequence number assigned by the server,
// not by client clocks (which differ between devices).
//
// Wide-column layout (e.g. Cassandra):
//   PRIMARY KEY ((conversation_id), seq)  WITH CLUSTERING ORDER BY (seq DESC)
// -> one partition per conversation, newest first; very large conversations may need
//    an extra time bucket in the partition key to keep partitions bounded.

public StoredMessage append(String conversationId, String senderId,
                            String clientMessageId, String body) {
    // Retries from the client carry the same clientMessageId: return the original.
    Optional<StoredMessage> dup = dedup.find(conversationId, clientMessageId);
    if (dup.isPresent()) return dup.get();

    long seq = sequences.next(conversationId);       // e.g. Redis INCR conv:{id}:seq
    StoredMessage m = new StoredMessage(conversationId, seq, senderId, body, Instant.now());
    store.insert(m);
    dedup.remember(conversationId, clientMessageId, m);
    return m;
}

// Sync after reconnect: each device remembers the last seq it has per conversation.
public List<StoredMessage> since(String conversationId, long lastSeq, int limit) {
    return store.query("SELECT * FROM messages WHERE conversation_id = ? AND seq > ? " +
                       "ORDER BY seq ASC LIMIT ?", conversationId, lastSeq, limit);
}
