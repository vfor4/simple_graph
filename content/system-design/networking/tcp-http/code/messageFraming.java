// TCP delivers a stream of bytes, not messages. One read() may return half a message,
// or the end of one message and the start of the next.
byte[] buffer = new byte[1024];
int n = in.read(buffer);              // WRONG: n can be anything from 1 to 1024

// Framing: the sender writes the length first...
var out = new DataOutputStream(socket.getOutputStream());
out.writeInt(payload.length);
out.write(payload);

// ...and the receiver reads exactly that many bytes.
var in2 = new DataInputStream(socket.getInputStream());
int length = in2.readInt();
byte[] message = new byte[length];
in2.readFully(message);               // keeps reading until all `length` bytes arrived

// HTTP/1.1 frames a body with Content-Length; gRPC puts a 5-byte prefix
// (1 byte "compressed?" flag + 4 bytes length) in front of every message.
