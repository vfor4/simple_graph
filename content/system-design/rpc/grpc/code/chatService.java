// chat_service.proto, in protobuf syntax: the schema both sides compile
syntax = "proto3";
package chat.v1;
option java_package = "com.example.chat.v1";
option java_multiple_files = true;

message SendRequest {
  string chat_id = 1;
  string text = 2;
}

message SendReply {
  string message_id = 1;
}

service ChatService {
  rpc Send(SendRequest) returns (SendReply);
}
