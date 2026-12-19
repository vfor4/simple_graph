@Configuration
public class ClientsConfig {
    @Bean
    RestClient paymentClient(RestClient.Builder builder) {   // Boot's builder: converters, observability
        return builder.baseUrl("https://payments.internal")
                      .defaultHeader("X-Client", "shop")
                      .build();                              // build ONCE, reuse (thread-safe)
    }
}

@Service
public class PaymentGateway {
    private final RestClient client;
    public PaymentGateway(RestClient paymentClient) { this.client = paymentClient; }

    public PaymentDto get(String id) {
        return client.get().uri("/payments/{id}", id)
                     .retrieve()
                     .body(PaymentDto.class);               // 4xx/5xx -> exception by default
    }

    public PaymentDto charge(ChargeRequest req, String idempotencyKey) {
        return client.post().uri("/payments")
                     .header("Idempotency-Key", idempotencyKey)
                     .body(req)
                     .retrieve()
                     .body(PaymentDto.class);
    }
}

// Same call with RestTemplate (older API, template methods):
PaymentDto p = restTemplate.getForObject("https://payments.internal/payments/{id}", PaymentDto.class, id);
