@Service
public class OrderService {
    @Timed public void place(Order order) {
        validate(order);
        audit(order);        // this.audit(...): goes to the target object, not the proxy
    }

    @Timed public void audit(Order order) { /* ... */ }
}

// caller -> [proxy] -> advice -> place()  ->  this.audit()   (no advice)
//
// Output when calling orderService.place(order):
//   [around] place
//   (nothing for audit)
//
// Fixes:
// 1. Move audit() into another bean and call it through that bean (best).
// 2. Inject the proxy into itself: @Lazy @Autowired OrderService self; then self.audit(order).
// 3. AopContext.currentProxy() with exposeProxy = true (discouraged: couples code to AOP).
// 4. AspectJ weaving, which changes the bytecode instead of using a proxy.
