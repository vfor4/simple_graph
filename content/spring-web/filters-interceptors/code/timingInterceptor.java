public class TimingInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
        req.setAttribute("start", System.nanoTime());
        if (handler instanceof HandlerMethod hm && hm.hasMethodAnnotation(AdminOnly.class)
                && !isAdmin(req)) {
            res.setStatus(HttpServletResponse.SC_FORBIDDEN);
            return false;                         // stop: no handler, no postHandle
        }
        return true;
    }

    @Override   // only after a successful handler call, NOT after an exception
    public void postHandle(HttpServletRequest req, HttpServletResponse res, Object handler, ModelAndView mv) {}

    @Override   // always runs if preHandle returned true, ex != null on failure
    public void afterCompletion(HttpServletRequest req, HttpServletResponse res, Object handler, Exception ex) {
        long ms = (System.nanoTime() - (long) req.getAttribute("start")) / 1_000_000;
        log.info("{} {} -> {} in {} ms", req.getMethod(), req.getRequestURI(), res.getStatus(), ms);
    }
}

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new TimingInterceptor())
                .addPathPatterns("/api/**")
                .excludePathPatterns("/api/health");
    }
}
