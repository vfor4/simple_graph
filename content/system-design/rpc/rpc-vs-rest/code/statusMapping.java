// Errors: REST uses HTTP status codes, gRPC its own status codes.
// The usual mapping, as used by gateways such as grpc-gateway:
//
//   gRPC status            HTTP status
//   INVALID_ARGUMENT       400 Bad Request
//   UNAUTHENTICATED        401 Unauthorized
//   PERMISSION_DENIED      403 Forbidden
//   NOT_FOUND              404 Not Found
//   ALREADY_EXISTS         409 Conflict
//   RESOURCE_EXHAUSTED     429 Too Many Requests
//   UNIMPLEMENTED          501 Not Implemented
//   UNAVAILABLE            503 Service Unavailable
//   DEADLINE_EXCEEDED      504 Gateway Timeout
//   INTERNAL / UNKNOWN     500 Internal Server Error

// In gRPC, the HTTP status of a failed call is still usually 200:
// the real result travels in the grpc-status trailer.
responseObserver.onError(Status.NOT_FOUND.withDescription("no chat demo").asRuntimeException());
