@Service
public class OrderService {
    public void importAll(List<Order> orders) {
        for (Order o : orders) save(o);      // this.save(): bypasses the proxy
    }

    @Transactional
    public void save(Order o) {
        // TransactionSynchronizationManager.isActualTransactionActive() == false here
        jdbc.update(/* ... */);
        throw new IllegalStateException();   // nothing is rolled back: there was no transaction
    }
}

// The same happens for a @Transactional method called from @PostConstruct:
// the proxy is created after initialization, so `this` is the raw object.

// Fix: call save() through another bean, or put @Transactional on importAll().
