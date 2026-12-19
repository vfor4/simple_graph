@Component @Scope("prototype")
class ShoppingCart { }

@Service                                  // singleton
class CheckoutService {
    @Autowired ShoppingCart cart;         // injected ONCE: every call shares this one cart

    @Autowired ObjectProvider<ShoppingCart> carts;
    ShoppingCart newCart() { return carts.getObject(); }   // a new cart each call

    @Lookup                               // Spring overrides this method in a CGLIB subclass
    ShoppingCart lookupCart() { return null; }             // a new cart each call
}

// @Lookup only works on beans the container instantiates itself (component scanning,
// registerBean). On a bean returned from a @Bean method it is ignored:
// the method returns null, so use ObjectProvider there.
