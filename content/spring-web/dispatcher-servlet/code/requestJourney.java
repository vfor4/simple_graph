// GET /orders/42  with  Accept: application/json

// Servlet container (Tomcat): picks a worker thread
//   -> Filter chain (encoding, Spring Security, your filters)
//   -> DispatcherServlet (mapped to "/")
//        RequestMappingHandlerMapping   finds OrderController#get(Long), plus interceptors
//        RequestMappingHandlerAdapter   resolves "42" -> Long via @PathVariable
//        OrderController.get(42)        returns OrderDto
//        RequestResponseBodyMethodProcessor + Jackson converter -> {"id":42,...}
//   <- back through the filters (they can still see the response)

@RestController
@RequestMapping("/orders")
public class OrderController {
    @GetMapping("/{id}")
    public OrderDto get(@PathVariable Long id) {
        return service.find(id);   // OrderNotFoundException -> HandlerExceptionResolver -> 404
    }
}

// No handler matches /ordrs/42:
// Spring 6.1+: the static resource handler (/**) is tried last and throws NoResourceFoundException -> 404
