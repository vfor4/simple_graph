// Declarative client: an interface, Spring generates the implementation (Spring 6+)
@HttpExchange("/products")
public interface ProductApi {
    @GetExchange("/{sku}")
    ProductDto get(@PathVariable String sku);

    @GetExchange
    List<ProductDto> search(@RequestParam String q, @RequestParam int page);

    @PostExchange
    ProductDto create(@RequestBody CreateProduct body);
}

@Bean
ProductApi productApi(RestClient.Builder builder) {
    RestClient client = builder.baseUrl("https://catalog.internal").build();
    return HttpServiceProxyFactory.builderFor(RestClientAdapter.create(client))
                                  .build()
                                  .createClient(ProductApi.class);
}

// Works the same over WebClient (WebClientAdapter) with Mono/Flux return types.
// Spring Framework 7 / Boot 4 can register such clients with less code. [verify: @ImportHttpServices details]
