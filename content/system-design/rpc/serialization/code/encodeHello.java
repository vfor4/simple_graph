// Schema shared by sender and receiver (hello.proto):
//   message Hello { string text = 1; }
Hello msg = Hello.newBuilder().setText("hi").build();

// JSON: the field name travels inside every message
String json = JsonFormat.printer().omittingInsignificantWhitespace().print(msg);
byte[] jsonBytes = json.getBytes(StandardCharsets.UTF_8);
// {"text":"hi"} → 7b 22 74 65 78 74 22 3a 22 68 69 22 7d   (13 bytes)

// Protobuf: field number and wire type, then length, then the value
byte[] protoBytes = msg.toByteArray();
// 0a    = (1 << 3) | 2   field number 1, wire type 2 (length-delimited)
// 02    = the value is 2 bytes long
// 68 69 = "hi" in UTF-8                                    (4 bytes)

// The receiver maps field 1 back to "text" using its own copy of the schema
Hello back = Hello.parseFrom(protoBytes);
