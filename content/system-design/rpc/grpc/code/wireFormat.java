// One unary call on the wire: one HTTP/2 stream (simplified, hex for the bytes).
//
// client → server  HEADERS  :method POST
//                           :path /chat.v1.ChatService/Send     package.Service/Method
//                           content-type: application/grpc
//                           te: trailers
//                           grpc-timeout: 2S                    the deadline travels too
// client → server  DATA     00 00 00 00 0d  + 13 bytes          flag 0 = not compressed,
//                           0a 04 "demo" 12 05 "hello"          then a 4-byte length
//
// server → client  HEADERS  :status 200
//                           content-type: application/grpc
// server → client  DATA     00 00 00 00 04  + 0a 02 "m1"        SendReply { message_id: "m1" }
// server → client  HEADERS  grpc-status: 0                      trailers: 0 = OK
//
// A failed call still has :status 200. The result is in the trailers:
//                  HEADERS  grpc-status: 3                      3 = INVALID_ARGUMENT
//                           grpc-message: text must not be blank
SendReply reply = chat.send(request);   // all of the above
