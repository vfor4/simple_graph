@Configuration
class TxConfig {
    @Bean
    TransactionTemplate readOnlyTx(PlatformTransactionManager tm) {
        TransactionTemplate t = new TransactionTemplate(tm);
        t.setReadOnly(true);
        t.setTimeout(5);                                   // seconds
        return t;
    }

    @Bean
    TransactionTemplate requiresNewTx(PlatformTransactionManager tm) {
        TransactionTemplate t = new TransactionTemplate(tm);
        t.setPropagationBehavior(TransactionDefinition.PROPAGATION_REQUIRES_NEW);
        t.setIsolationLevel(TransactionDefinition.ISOLATION_SERIALIZABLE);
        return t;
    }
}

// WRONG: changes the shared, auto-configured template for every caller
// and races with other threads using it.
void report() {
    sharedTx.setReadOnly(true);
    sharedTx.execute(s -> reports.build());
}
