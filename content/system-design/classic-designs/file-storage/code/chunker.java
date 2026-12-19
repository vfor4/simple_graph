// Split a file into fixed-size blocks and identify each block by its SHA-256 hash.
// Dropbox has described syncing files as blocks of up to 4 MiB, each named by its hash;
// a file version is then just the ordered list of block hashes ("blocklist").
public static List<Block> split(Path file) throws IOException {
    final int BLOCK_SIZE = 4 * 1024 * 1024;
    List<Block> blocks = new ArrayList<>();
    try (InputStream in = Files.newInputStream(file)) {
        byte[] buf = new byte[BLOCK_SIZE];
        int n, index = 0;
        while ((n = in.readNBytes(buf, 0, BLOCK_SIZE)) > 0) {
            MessageDigest sha = MessageDigest.getInstance("SHA-256");
            sha.update(buf, 0, n);
            blocks.add(new Block(index++, HexFormat.of().formatHex(sha.digest()), n));
        }
    } catch (NoSuchAlgorithmException e) {
        throw new IllegalStateException(e);
    }
    return blocks;
}
// Editing the middle of a 1 GB file changes only the blocks that contain the edit
// (with fixed-size blocks, an insertion shifts later blocks; content-defined
// chunking with a rolling hash avoids that).
