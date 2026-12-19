public interface Greeter { String greet(String name); }

@Service
public class GreeterImpl implements Greeter {
    @Timed public String greet(String name) { return "hi " + name; }
}

// Spring Framework default (proxyTargetClass = false):
greeter.getClass();                  // a JDK proxy class, e.g. jdk.proxy2.$Proxy23: implements Greeter only
context.getBean(GreeterImpl.class);  // NoSuchBeanDefinitionException: the bean is not a GreeterImpl

// A class without interfaces always gets a CGLIB subclass:
orderService.getClass();             // OrderService$$SpringCGLIB$$0

// Spring Boot default (spring.aop.proxy-target-class=true): CGLIB even with interfaces,
// so injecting GreeterImpl directly also works.
