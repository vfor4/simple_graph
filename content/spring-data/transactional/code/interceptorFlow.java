// What the proxy runs around a @Transactional method
// (simplified from TransactionAspectSupport.invokeWithinTransaction)
Object invoke(MethodInvocation call) throws Throwable {
    TransactionAttribute attr = attributes.get(call.getMethod(), targetClass);
    // @Transactional on the method, else on the class: propagation, isolation, rollback rules...
    PlatformTransactionManager tm = determineTransactionManager(attr);

    TransactionStatus status = tm.getTransaction(attr);   // the same call as in your own code
    Object result;
    try {
        result = call.proceed();                          // the real method on the target
    } catch (Throwable ex) {
        if (attr.rollbackOn(ex)) tm.rollback(status);     // RuntimeException or Error by default
        else tm.commit(status);                           // checked exception: COMMIT
        throw ex;
    }
    tm.commit(status);
    return result;
}
