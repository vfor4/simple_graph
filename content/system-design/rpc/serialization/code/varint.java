// How protobuf writes an integer as a varint (simplified: non-negative int).
static byte[] writeVarint(int value) {
    var out = new ByteArrayOutputStream();
    while (value >= 0x80) {                // more than 7 bits left?
        out.write((value & 0x7F) | 0x80);  // low 7 bits, top bit 1 = "more bytes follow"
        value >>>= 7;                      // move to the next 7 bits
    }
    out.write(value);                      // last group, top bit 0 = "last byte"
    return out.toByteArray();
}

static int readVarint(byte[] bytes) {
    int result = 0;
    int shift = 0;
    for (byte b : bytes) {
        result |= (b & 0x7F) << shift;     // put these 7 bits in place
        if ((b & 0x80) == 0) break;        // top bit 0: that was the last byte
        shift += 7;
    }
    return result;
}

writeVarint(150);                          // 96 01
readVarint(new byte[] { (byte) 0x96, 0x01 }); // 150
// message Item { int32 id = 1; }  with id = 150  →  08 96 01
//   08 = (1 << 3) | 0   field number 1, wire type 0 (varint)
