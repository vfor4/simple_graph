// REST with Spring Web: resources (nouns) + HTTP methods (verbs).
@RestController
@RequestMapping("/chats/{chatId}")
class ChatController {

    @PostMapping("/messages")                         // create a message resource
    ResponseEntity<MessageDto> send(@PathVariable String chatId, @RequestBody SendMessage body) {
        MessageDto created = chats.addMessage(chatId, body.text());
        return ResponseEntity
                .created(URI.create("/chats/" + chatId + "/messages/" + created.id()))
                .body(created);                       // 201 Created + Location header
    }

    @GetMapping("/messages/{id}")                     // read it back: cacheable GET
    MessageDto get(@PathVariable String chatId, @PathVariable String id) {
        return chats.message(chatId, id);             // unknown id → 404 via an exception handler
    }

    @GetMapping(path = "/events", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    SseEmitter events(@PathVariable String chatId) {  // streaming is added next to REST: SSE
        SseEmitter emitter = new SseEmitter(0L);      // 0 = no timeout
        chats.subscribe(chatId, event -> sendOrClose(emitter, event)); // send() throws IOException
        return emitter;
    }
}
