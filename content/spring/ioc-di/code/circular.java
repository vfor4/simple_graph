@Service
class A { A(B b) { } }

@Service
class B { B(A a) { } }
// Startup fails: BeanCurrentlyInCreationException.
// To build A, Spring needs B; to build B, it needs A, which is still being created.

@Service
class C { @Autowired D d; }

@Service
class D { @Autowired C c; }
// Plain Spring Framework resolves this: C is instantiated, exposed early, then D gets it.
// Spring Boot 2.6+ refuses it by default (spring.main.allow-circular-references=false).

// Better fix than allowing cycles: remove them, for example by moving
// the shared logic into a third bean that both depend on,
// or by publishing an event instead of calling back.
