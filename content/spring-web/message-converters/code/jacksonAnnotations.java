@JsonInclude(JsonInclude.Include.NON_NULL)          // omit null fields
public record UserDto(
        long id,
        @JsonProperty("full_name") String name,     // rename in JSON
        @JsonIgnore String passwordHash,            // never written or read
        @JsonFormat(pattern = "yyyy-MM-dd") LocalDate birthday,
        Instant createdAt) {}                       // ISO-8601 string with Spring Boot defaults

// {"id":7,"full_name":"An","birthday":"1999-05-01","createdAt":"2026-12-19T08:00:00Z"}

// Read-only / write-only fields
public class SignUp {
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY) public String password;  // accepted, never echoed
}

// Unknown fields: Spring's builder disables FAIL_ON_UNKNOWN_PROPERTIES,
// so {"id":1,"extra":true} is accepted and "extra" is ignored.
// To be strict:  spring.jackson.deserialization.fail-on-unknown-properties=true
