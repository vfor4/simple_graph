// A Condition decides whether a bean definition is registered at all
class OnLinuxCondition implements Condition {
    @Override
    public boolean matches(ConditionContext context, AnnotatedTypeMetadata metadata) {
        String os = context.getEnvironment().getProperty("os.name", "");
        return os.toLowerCase().contains("linux");
        // available: getEnvironment(), getBeanFactory(), getRegistry(),
        // getResourceLoader(), getClassLoader(); never touch bean INSTANCES here
    }
}

@Configuration
class NotifierConfig {
    @Bean
    @Conditional(OnLinuxCondition.class)        // all listed conditions must match
    DesktopNotifier linuxNotifier() { return new NotifySendNotifier(); }
}

// @Profile is itself a condition: it is meta-annotated with
// @Conditional(ProfileCondition.class)
