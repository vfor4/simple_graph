// Before RPC: one remote "add" written by hand, on both sides.
// Client
try (Socket socket = new Socket("calc.internal", 9000)) {
    socket.setSoTimeout(2_000);                  // you decide what a timeout means
    var out = new DataOutputStream(socket.getOutputStream());
    var in = new DataInputStream(socket.getInputStream());
    out.writeUTF("add");                         // invent a format: the name...
    out.writeInt(2);                             // ...then each argument
    out.writeInt(3);
    out.flush();
    int sum = in.readInt();                      // read the answer back
}

// Server: must read in exactly the same order, or the bytes mean something else
String name = in.readUTF();
if (name.equals("add")) {
    int a = in.readInt();
    int b = in.readInt();
    out.writeInt(a + b);
}
// ...and again for every new function, in every language that calls it.
