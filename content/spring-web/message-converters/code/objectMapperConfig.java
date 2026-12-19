// BAD: replaces Spring Boot's ObjectMapper and loses its settings
@Bean
public ObjectMapper objectMapper() {
    return new ObjectMapper();   // no JavaTimeModule: LocalDate fails
                                 // ("Java 8 date/time type not supported by default"),
                                 // unknown fields now fail, dates as numbers, spring.jackson.* ignored
}

// BAD: a private mapper in a service behaves differently from the HTTP layer
private final ObjectMapper mapper = new ObjectMapper();

// GOOD: properties
//   spring.jackson.default-property-inclusion=non_null
//   spring.jackson.serialization.indent-output=true

// GOOD: customize Boot's builder instead of replacing it
@Bean
Jackson2ObjectMapperBuilderCustomizer jsonCustomizer() {
    return builder -> builder.featuresToEnable(DeserializationFeature.FAIL_ON_NULL_FOR_PRIMITIVES);
}

// GOOD: inject the shared, configured mapper where you need one
public AuditWriter(ObjectMapper mapper) { this.mapper = mapper; }
