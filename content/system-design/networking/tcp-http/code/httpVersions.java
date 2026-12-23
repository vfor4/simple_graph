// java.net.http.HttpClient asks for HTTP/2 by default and falls back to HTTP/1.1
// if the server does not support it.
HttpClient client = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_2)
        .build();

// 20 requests at once. With HTTP/2 they share one TCP connection as 20 streams.
List<CompletableFuture<HttpResponse<String>>> calls = IntStream.rangeClosed(1, 20)
        .mapToObj(i -> HttpRequest.newBuilder(URI.create("https://api.example.com/items/" + i)).build())
        .map(request -> client.sendAsync(request, HttpResponse.BodyHandlers.ofString()))
        .toList();

HttpResponse<String> first = calls.get(0).join();
first.version();                      // HTTP_2 if the server agreed, otherwise HTTP_1_1
