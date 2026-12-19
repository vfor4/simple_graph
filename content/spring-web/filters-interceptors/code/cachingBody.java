// BAD: the body is a stream and can be read only once
String body = new String(request.getInputStream().readAllBytes());
chain.doFilter(request, response);    // controller: HttpMessageNotReadableException "Required request body is missing"

// GOOD: wrap it; the wrapper copies the bytes AS the controller reads them
@Component
public class RequestLoggingFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        var wrappedReq = new ContentCachingRequestWrapper(req, 10_000);   // limit the cached size
        var wrappedRes = new ContentCachingResponseWrapper(res);
        try {
            chain.doFilter(wrappedReq, wrappedRes);
        } finally {
            // available only AFTER the chain ran
            log.debug("req={} res={}",
                    new String(wrappedReq.getContentAsByteArray(), StandardCharsets.UTF_8),
                    new String(wrappedRes.getContentAsByteArray(), StandardCharsets.UTF_8));
            wrappedRes.copyBodyToResponse();      // forget this and the client gets an empty body
        }
    }
}
// Never log passwords, tokens or personal data from bodies.
