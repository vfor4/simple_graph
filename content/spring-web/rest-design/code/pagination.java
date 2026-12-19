// Offset pagination: simple, supports "jump to page 50", slow and unstable on large tables
@GetMapping("/products")
public PagedModel<ProductDto> list(@PageableDefault(size = 20, sort = "id") Pageable pageable) {
    return new PagedModel<>(repo.findAll(pageable).map(mapper::toDto));
}
// GET /products?page=3&size=20&sort=price,desc
// SQL: ... ORDER BY price DESC LIMIT 20 OFFSET 60     <- the DB still walks 60 rows
// Inserts between requests shift rows: items appear twice or are skipped
// Cap the size: spring.data.web.pageable.max-page-size=100

// Keyset (cursor) pagination: fast and stable, only "next"
@GetMapping("/events")
public Slice<EventDto> events(@RequestParam(required = false) Long after,
                              @RequestParam(defaultValue = "50") int size) {
    return repo.findByIdGreaterThanOrderByIdAsc(after == null ? 0 : after, PageRequest.ofSize(size));
}
// SQL: WHERE id > :after ORDER BY id LIMIT 50     <- uses the index, no counting
// Response: { "items": [...], "nextCursor": "1050" }
