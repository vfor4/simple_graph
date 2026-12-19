// Global configuration (Spring MVC)
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://app.shop.com", "https://admin.shop.com")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE")
                .allowedHeaders("Authorization", "Content-Type")
                .exposedHeaders("Location", "X-Correlation-Id")   // readable by JS
                .allowCredentials(true)                           // cookies / Authorization
                .maxAge(3600);
    }
}

// Per controller or method
@CrossOrigin(origins = "https://partner.example.com")
@GetMapping("/api/public/catalog")
public List<ProductDto> catalog() { ... }
