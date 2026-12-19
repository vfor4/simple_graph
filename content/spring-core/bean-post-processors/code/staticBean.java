@Configuration
class InfraConfig {

    private final AuditService audit;            // this config class has dependencies

    InfraConfig(AuditService audit) { this.audit = audit; }

    // static: Spring can call it WITHOUT creating InfraConfig first
    @Bean
    static TimingPostProcessor timingPostProcessor() {
        return new TimingPostProcessor();
    }

    // Non-static version: to call the method, Spring must create InfraConfig
    // (and AuditService) during the post-processor phase, too early.
    // The log then says:
    //   Bean 'auditService' ... is not eligible for getting processed by all
    //   BeanPostProcessors (for example: not eligible for auto-proxying)
    // and @Transactional on AuditService silently stops working.
}
