public record CreateOrder(@NotNull int quantity, @NotNull Boolean gift) {}

// Request: {"gift": true}          (quantity missing)
// Jackson sets quantity = 0, @NotNull on a primitive never fails -> order with 0 items

// Fix: wrapper type + the real rule
public record CreateOrder(@NotNull @Positive Integer quantity, @NotNull Boolean gift) {}

// Nested object without @Valid: its constraints are ignored
public record CreateUser(@NotNull Address address) {}        // address.city may be blank!
public record CreateUser(@NotNull @Valid Address address) {} // checked
