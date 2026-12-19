@PostMapping(path = "/orders", consumes = "application/json", produces = "application/json")
public OrderDto create(@RequestBody CreateOrder body) { ... }

// READING: Content-Type of the request picks the converter
//   Content-Type: application/json            -> Jackson converter reads CreateOrder
//   Content-Type: text/plain                  -> 415 Unsupported Media Type
//   (no converter can read that type, or it does not match "consumes")
//   body is not valid JSON / wrong field type -> 400 HttpMessageNotReadableException

// WRITING: Accept header + "produces" + return type pick the converter
//   Accept: application/json                  -> 200, JSON body
//   Accept: application/xml (no XML converter)-> 406 Not Acceptable
//   no Accept header                          -> server chooses (JSON first)

// Typical converters registered by Spring Boot, tried in order:
//   ByteArray, String (text/plain), Resource, ..., Jackson JSON, (Jackson XML if on classpath)
// so a method returning String writes text/plain, NOT a JSON string.
