@Component
@Order(Ordered.HIGHEST_PRECEDENCE)               // before Spring Security (-100) and everything else
public class CorrelationIdFilter extends OncePerRequestFilter {   // once per request, not per dispatch

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        String id = Optional.ofNullable(request.getHeader("X-Correlation-Id"))
                            .orElseGet(() -> UUID.randomUUID().toString());
        MDC.put("correlationId", id);             // every log line of this request gets the id
        response.setHeader("X-Correlation-Id", id);
        try {
            chain.doFilter(request, response);    // the rest of the chain + DispatcherServlet
        } finally {
            MDC.remove("correlationId");          // threads are reused: always clean up
        }
    }
}
