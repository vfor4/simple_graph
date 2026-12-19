// See every statement in development:
spring.jpa.show-sql=true                                      // or better, with formatting:
logging.level.org.hibernate.SQL=DEBUG
spring.jpa.properties.hibernate.generate_statistics=true    // "N JDBC statements executed" per session

// Assert the number of queries in tests, so N+1 cannot come back unnoticed
// (e.g. with the datasource-proxy or hypersistence-utils libraries):
@Test
void recentOrdersUsesTwoQueries() {
    SQLStatementCountValidator.reset();
    service.recentOrders();
    SQLStatementCountValidator.assertSelectCount(2);
}

// In production: many identical fast queries per request in APM traces,
// or one query with a huge "calls" count in pg_stat_statements.

// Make lazy loading outside transactions fail loudly instead of silently querying:
spring.jpa.open-in-view=false      // LazyInitializationException instead of hidden queries in the view
