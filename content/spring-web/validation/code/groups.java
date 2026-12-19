public interface OnCreate {}
public interface OnUpdate {}

public class ProductForm {
    @Null(groups = OnCreate.class)              // the server assigns the id
    @NotNull(groups = OnUpdate.class)
    private Long id;

    @NotBlank(groups = {OnCreate.class, OnUpdate.class})
    private String name;
}

@PostMapping("/products")
public ProductDto create(@Validated(OnCreate.class) @RequestBody ProductForm form) { ... }

@PutMapping("/products/{id}")
public ProductDto update(@Validated(OnUpdate.class) @RequestBody ProductForm form) { ... }

// @Valid cannot take groups: only Spring's @Validated can.
// Constraints without "groups" belong to Default and are NOT checked when a group is given.
// Often simpler: two records, CreateProduct and UpdateProduct.
