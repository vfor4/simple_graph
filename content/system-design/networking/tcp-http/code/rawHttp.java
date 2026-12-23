// HTTP/1.1 is text written into a TCP connection. A socket is all you need to send a request.
try (Socket socket = new Socket("localhost", 8080)) {
    String body = "{\"text\":\"hello\"}";
    String request =
            "POST /chats/demo/messages HTTP/1.1\r\n" +   // method, path, version
            "Host: localhost:8080\r\n" +                 // headers, one per line
            "Content-Type: application/json\r\n" +
            "Content-Length: 16\r\n" +                   // where the body ends
            "Connection: close\r\n" +
            "\r\n" +                                     // empty line: headers end here
            body;
    socket.getOutputStream().write(request.getBytes(StandardCharsets.UTF_8));
    socket.getOutputStream().flush();                    // TCP delivers the bytes

    String response = new String(socket.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
    // HTTP/1.1 201 Created
    // Content-Type: application/json
    //
    // {"id":"m1"}
}
