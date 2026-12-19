@RestController                       // = @Controller + @ResponseBody on every method
@RequestMapping("/api/products")      // class-level prefix
public class ProductController {

    private final ProductService service;
    public ProductController(ProductService service) { this.service = service; }

    @GetMapping                       // GET /api/products?page=0
    public List<ProductDto> list(@RequestParam(defaultValue = "0") int page) {
        return service.list(page);
    }

    @GetMapping("/{id}")              // GET /api/products/42
    public ProductDto get(@PathVariable long id) { return service.get(id); }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ProductDto> create(@RequestBody CreateProduct body) {
        ProductDto created = service.create(body);
        return ResponseEntity.created(URI.create("/api/products/" + created.id())).body(created);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable long id) { service.delete(id); }
}

// @Controller without @ResponseBody: the String is a VIEW NAME, not the body
@Controller
public class PageController {
    @GetMapping("/home") public String home() { return "home"; }   // renders templates/home.html
}
