// A custom parameter type: controllers just declare "CurrentUser user".
public record CurrentUser(long id, String name) {}

public class CurrentUserResolver implements HandlerMethodArgumentResolver {
    @Override
    public boolean supportsParameter(MethodParameter parameter) {
        return parameter.getParameterType() == CurrentUser.class;
    }

    @Override
    public Object resolveArgument(MethodParameter parameter, ModelAndViewContainer mav,
                                  NativeWebRequest request, WebDataBinderFactory binders) {
        String token = request.getHeader("Authorization");
        return tokenService.userFor(token);          // tokenService injected in the constructor
    }
}

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addArgumentResolvers(List<HandlerMethodArgumentResolver> resolvers) {
        resolvers.add(new CurrentUserResolver(tokenService));
    }
}

@GetMapping("/me")
public Profile me(CurrentUser user) { return profiles.of(user.id()); }
