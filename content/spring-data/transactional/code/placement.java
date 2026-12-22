@Service
@Transactional(readOnly = true)               // default for every method of this class
public class OrderService {

    public Order find(long id) { /* ... */ }  // read-only transaction

    @Transactional                            // the method's annotation wins: read-write
    public void place(Order order) { /* ... */ }

    @Transactional("billingTx")               // another transaction manager, by bean name
    public void bill(Order order) { /* ... */ }
}

// Not covered: methods inherited from a superclass that has no @Transactional.
// Annotate concrete classes rather than interfaces.
