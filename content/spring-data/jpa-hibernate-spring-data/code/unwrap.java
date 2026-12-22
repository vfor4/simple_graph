@Service
class ReportService {
    @PersistenceContext
    private EntityManager em;   // a shared proxy: delegates to the transaction's EntityManager

    @Transactional(readOnly = true)
    public List<Order> big() {
        // Hibernate-specific API, when JPA has no equivalent
        Session session = em.unwrap(Session.class);
        session.setDefaultReadOnly(true);           // no snapshots for dirty checking

        // JPA standard API, with a provider-specific hint
        return em.createQuery("select o from Order o", Order.class)
                 .setHint("org.hibernate.fetchSize", 500)
                 .getResultList();
    }
}
