// The four kinds of call: the word "stream" on the request side, the response side, or both.
service ChatService {
  rpc Send(SendRequest) returns (SendReply);                            // unary
  rpc StreamTimeline(TimelineRequest) returns (stream TimelineEvent);   // server streaming
  rpc Upload(stream Chunk) returns (UploadSummary);                     // client streaming
  rpc Chat(stream ChatMessage) returns (stream ChatMessage);            // bidirectional
}
