// Without timeouts, a stuck downstream service holds your request threads forever.
// The JDK HttpURLConnection-based factory (RestTemplate's old default) has NO timeouts.

@Bean
RestClient inventoryClient(RestClient.Builder builder) {
    HttpClient http = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(2))        // TCP connect
            .build();
    var factory = new JdkClientHttpRequestFactory(http);
    factory.setReadTimeout(Duration.ofSeconds(5));       // waiting for the response
    return builder.baseUrl("https://inventory.internal")
                  .requestFactory(factory)
                  .build();
}

// Apache HttpClient 5: also limit the connection pool and the wait for a free connection
//   PoolingHttpClientConnectionManager: setMaxTotal(200), setDefaultMaxPerRoute(50)
//   (the defaults are small: 25 total, 5 per host -> threads queue for a connection under load)

// Choose the timeout from the caller's budget:
//   our SLA 1 s -> inventory call read timeout ~300 ms, not 30 s
