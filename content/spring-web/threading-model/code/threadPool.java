// Spring Boot + Tomcat defaults (application.properties)
server.tomcat.threads.max=200 // worker threads = requests processed at the same time
server.tomcat.threads.min-spare=10
server.tomcat.max-connections=8192 // open connections Tomcat accepts and keeps
server.tomcat.accept-count=100 // OS queue when max-connections is reached

// Pool exhaustion, step by step:
// 1. a downstream call starts taking 10 s instead of 50 ms
// 2. each request holds a worker thread for 10 s
// 3. at ~20 requests/s, all 200 threads are busy waiting
// 4. new requests queue -> latency grows for EVERY endpoint, even /health
// 5. queues fill -> connection timeouts / refused connections
// 
// Fixes: timeouts on outgoing calls, circuit breaker, bulkhead per dependency,
//        DB pool sized together with threads (spring.datasource.hikari.maximum-pool-size, default 10)
