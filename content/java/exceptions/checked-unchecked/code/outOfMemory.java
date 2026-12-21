// 1. Leak: objects stay reachable forever, so the GC is not allowed to free them
static final Map<String, byte[]> CACHE = new HashMap<>();   // static, unbounded, never evicted

void handle(Request request) {
    CACHE.put(request.id(), request.body());   // one more entry per request...
}   // ...after hours: java.lang.OutOfMemoryError: Java heap space

// 2. Too much data at once
List<Order> all = orderRepository.findAll();   // 10 million rows as objects in the heap
// fix: page or stream it: findAll(PageRequest.of(page, 1_000)), or a Stream with a fetch size

// The message names the memory area that ran out:
//   Java heap space                   live objects outgrow -Xmx (leak, or too much data)
//   GC overhead limit exceeded        GC runs almost all the time and frees almost nothing
//   Metaspace                         too many classes loaded (class loader leak on redeploy)
//   unable to create native thread    too many threads for the OS / container limits
//   Direct buffer memory              ByteBuffer.allocateDirect beyond -XX:MaxDirectMemorySize

// Diagnose: get a heap dump at the moment it happens, open it in Eclipse MAT or VisualVM
//   java -Xmx2g -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps -jar app.jar

// Don't: the heap is still full and any thread may fail next, in the middle of an update
try {
    process(batch);
} catch (OutOfMemoryError e) {
    log.error("OOM, continuing");   // wrong: let the process die and restart
}                                   // (-XX:+ExitOnOutOfMemoryError does that for you)
