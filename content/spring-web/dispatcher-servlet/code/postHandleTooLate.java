public class VersionHeaderInterceptor implements HandlerInterceptor {
    @Override
    public void postHandle(HttpServletRequest req, HttpServletResponse res,
                           Object handler, ModelAndView mv) {
        res.setHeader("X-Api-Version", "2");   // too late for @ResponseBody methods:
    }                                          // the body was written and the response may be committed
}

// Fix 1: set it before the handler runs
@Override
public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
    res.setHeader("X-Api-Version", "2");
    return true;
}

// Fix 2: ResponseBodyAdvice runs just before the converter writes the body
@ControllerAdvice
public class VersionAdvice implements ResponseBodyAdvice<Object> {
    public boolean supports(MethodParameter m, Class<? extends HttpMessageConverter<?>> c) { return true; }

    public Object beforeBodyWrite(Object body, MethodParameter m, MediaType type,
                                  Class<? extends HttpMessageConverter<?>> c,
                                  ServerHttpRequest req, ServerHttpResponse res) {
        res.getHeaders().add("X-Api-Version", "2");
        return body;
    }
}
