// 2xx
200 OK               // body with the result
201 Created          // new resource, Location header
202 Accepted         // accepted, processed later (return a link to check the status)
204 No Content       // success, no body (DELETE, some PUTs)

// 4xx: the client must change something
400 Bad Request      // malformed: invalid JSON, wrong types, failed validation
401 Unauthorized     // not authenticated: missing or invalid credentials
403 Forbidden        // authenticated, but not allowed
404 Not Found        // no such resource (or hidden on purpose)
405 Method Not Allowed
409 Conflict         // conflicts with current state: duplicate, wrong state transition
412 Precondition Failed // If-Match ETag does not match: someone else changed it
415 Unsupported Media Type
422 Unprocessable Content // well-formed but semantically invalid (some teams use it for validation)
429 Too Many Requests // rate limited, with Retry-After

// 5xx: the server failed, the client may retry later
500 Internal Server Error
502 Bad Gateway / 503 Service Unavailable / 504 Gateway Timeout
