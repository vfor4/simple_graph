// Upload protocol: send hashes first, upload only blocks the server lacks,
// then commit the new version's blocklist in the metadata database.
public void sync(Path file, String path) throws IOException {
    List<Block> blocks = Chunker.split(file);
    List<String> hashes = blocks.stream().map(Block::hash).toList();

    // 1. Which blocks does the server not have yet? (dedup across files and users)
    Set<String> missing = api.missingBlocks(hashes);

    // 2. Upload just those, in parallel, directly to block storage.
    for (Block b : blocks)
        if (missing.contains(b.hash())) blockStore.put(b.hash(), readBlock(file, b));

    // 3. Commit: a new file version = ordered list of hashes. The commit names the
    //    version it was based on; if someone else committed first, it is a conflict.
    CommitResult r = api.commit(path, hashes, localBaseVersion(path));
    if (r.conflict())
        saveAsConflictedCopy(file, path);    // keep both versions, let the user decide
}
// Other devices are notified (long polling or WebSocket), fetch the new blocklist,
// and download only blocks they do not have locally.
