// Without timeouts, a dead server can block this thread for minutes:
// TCP keeps retransmitting quietly before it gives up.
Socket socket = new Socket();
socket.connect(new InetSocketAddress("calc.internal", 9000), 1_000); // connect timeout: 1 s
socket.setSoTimeout(2_000);           // read timeout: each read() waits at most 2 s

try {
    int value = new DataInputStream(socket.getInputStream()).readInt();
} catch (SocketTimeoutException e) {
    // No data for 2 s. The server may still be working, or may be gone.
}
