@Configuration                       // subclassed with CGLIB at startup
class FullConfig {
    @Bean DataSource dataSource() { return new HikariDataSource(); }

    @Bean JdbcTemplate jdbc() {
        return new JdbcTemplate(dataSource());   // intercepted: returns the container's bean
    }
    @Bean TransactionManager tx() {
        return new DataSourceTransactionManager(dataSource());   // the same bean again
    }
}

@Configuration(proxyBeanMethods = false)     // no CGLIB subclass ("lite" @Bean methods)
class LiteConfig {
    @Bean DataSource dataSource() { return new HikariDataSource(); }

    @Bean JdbcTemplate jdbc() {
        return new JdbcTemplate(dataSource());   // plain Java call: a second pool!
    }
    // In lite mode, declare dependencies as parameters instead:
    @Bean TransactionManager tx(DataSource dataSource) {
        return new DataSourceTransactionManager(dataSource);
    }
}

context.getBean(FullConfig.class).getClass();   // FullConfig$$SpringCGLIB$$0
