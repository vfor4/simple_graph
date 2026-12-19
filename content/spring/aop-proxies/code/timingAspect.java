@Target(ElementType.METHOD) @Retention(RetentionPolicy.RUNTIME)
public @interface Timed { }

@Aspect
@Component
class TimingAspect {
    // pointcut: every method annotated with @Timed; advice: around it
    @Around("@annotation(com.shop.Timed)")
    public Object time(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.nanoTime();
        try {
            return pjp.proceed();                         // call the real method
        } finally {
            long ms = (System.nanoTime() - start) / 1_000_000;
            log.info("{} took {} ms", pjp.getSignature().toShortString(), ms);
        }
    }
}

@Service
class ReportService {
    @Timed public Report build() { /* ... */ }
}

// Other advice types: @Before, @AfterReturning, @AfterThrowing, @After (finally).
// In plain Spring, enable with @EnableAspectJAutoProxy; Spring Boot does it automatically.
