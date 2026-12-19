// A Filter @Bean or @Component is registered by Spring Boot for ALL URLs automatically.

// Control URL patterns and order with a registration bean:
@Bean
public FilterRegistrationBean<TenantFilter> tenantFilter() {
    var reg = new FilterRegistrationBean<>(new TenantFilter());
    reg.addUrlPatterns("/api/*");
    reg.setOrder(10);                       // lower runs first; Spring Security's chain is at -100
    return reg;
}

// Trap: the same filter added to Spring Security AND registered by Boot -> runs twice
@Bean
public JwtFilter jwtFilter() { return new JwtFilter(); }           // Boot registers it in the servlet chain

@Bean
SecurityFilterChain api(HttpSecurity http, JwtFilter jwt) throws Exception {
    http.addFilterBefore(jwt, UsernamePasswordAuthenticationFilter.class);   // ...and Security runs it again
    return http.build();
}

// Fix: stop Boot from registering it
@Bean
public FilterRegistrationBean<JwtFilter> jwtRegistration(JwtFilter filter) {
    var reg = new FilterRegistrationBean<>(filter);
    reg.setEnabled(false);
    return reg;
}
