@Retention(RUNTIME) @Target(TYPE)
@interface Timed { }

@Component
class TimingPostProcessor implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(Object bean, String name) {
        return bean;                          // before afterPropertiesSet() / init method
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String name) {
        if (!bean.getClass().isAnnotationPresent(Timed.class)) {
            return bean;                      // leave other beans untouched
        }
        ProxyFactory factory = new ProxyFactory(bean);
        factory.addAdvice((MethodInterceptor) call -> {
            long start = System.nanoTime();
            try { return call.proceed(); }
            finally { log.info("{} took {} µs", call.getMethod().getName(),
                               (System.nanoTime() - start) / 1_000); }
        });
        return factory.getProxy();            // the container stores and injects the PROXY
    }
}

@Timed @Service
class ReportService { ... }                   // every caller now gets the timed proxy
