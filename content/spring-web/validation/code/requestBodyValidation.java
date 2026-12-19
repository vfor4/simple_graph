// pom.xml: spring-boot-starter-validation (not included in spring-boot-starter-web)

public record CreateUser(
        @NotBlank @Size(max = 50) String name,
        @NotBlank @Email String email,
        @NotNull @Min(18) Integer age,            // Integer, not int: see the pitfall
        @Valid @NotNull Address address,          // @Valid cascades into the nested object
        List<@NotBlank String> tags) {}           // constraint on each element

public record Address(@NotBlank String city, @Pattern(regexp = "\\d{5}") String zip) {}

@PostMapping("/users")
public UserDto create(@Valid @RequestBody CreateUser body) { ... }

// Invalid body -> MethodArgumentNotValidException -> 400
// With ProblemDetail enabled, the default response is:
// { "status": 400, "title": "Bad Request", "detail": "Invalid request content.", ... }
// Field errors are in ex.getBindingResult().getFieldErrors(): map them yourself (see exception-handling)

// @NotNull : not null                  ("" and "  " pass)
// @NotEmpty: not null, length/size > 0 ("  " passes)
// @NotBlank: not null, at least one non-whitespace character (CharSequence only)
