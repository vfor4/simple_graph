// application.properties (Spring Boot uses HikariCP by default)
spring.datasource.url=jdbc:postgresql://db:5432/shop
spring.datasource.hikari.maximum-pool-size=10        // default 10
spring.datasource.hikari.minimum-idle=10             // default = max: a fixed-size pool is recommended
spring.datasource.hikari.connection-timeout=3000     // ms to wait for a free connection (default 30000)
spring.datasource.hikari.max-lifetime=1800000        // retire connections after 30 min (default);
                                                     // keep it below any DB/firewall idle cut-off
spring.datasource.hikari.leak-detection-threshold=20000   // log a stack trace if a connection is held > 20 s
spring.datasource.hikari.pool-name=shop-db

// When all connections are busy, getConnection() waits connection-timeout, then:
// SQLTransientConnectionException: shop-db - Connection is not available,
// request timed out after 3000ms (total=10, active=10, idle=0, waiting=37)
