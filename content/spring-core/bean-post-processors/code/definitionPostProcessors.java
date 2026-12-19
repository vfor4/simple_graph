// Works on bean DEFINITIONS, before any regular bean is created
@Component
class LazyReportsPostProcessor implements BeanFactoryPostProcessor {
    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory factory) {
        for (String name : factory.getBeanDefinitionNames()) {
            BeanDefinition definition = factory.getBeanDefinition(name);
            if (name.startsWith("report")) {
                definition.setLazyInit(true);      // change metadata, not an instance
            }
        }
        // factory.getBean(...) here would create beans too early:
        // they would miss post-processing such as autowiring or proxies.
    }
}

// Registers MORE definitions, before the other factory post-processors run
@Component
class ClientRegistrar implements BeanDefinitionRegistryPostProcessor {
    @Override
    public void postProcessBeanDefinitionRegistry(BeanDefinitionRegistry registry) {
        for (String partner : List.of("acme", "globex")) {
            registry.registerBeanDefinition(partner + "Client",
                new RootBeanDefinition(PartnerClient.class));
        }
    }
}
// Spring's own example: ConfigurationClassPostProcessor turns @Configuration,
// @ComponentScan and @Import into bean definitions this way.
