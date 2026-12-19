public interface FileStorage { void save(String name, byte[] data); }

@Configuration
class StorageConfig {

    @Bean @Profile("prod")                   // only when "prod" is active
    FileStorage s3Storage(S3Client s3) { return new S3Storage(s3); }

    @Bean @Profile("!prod")                  // every other case, including no profile
    FileStorage localStorage() { return new LocalDiskStorage(Path.of("/tmp/files")); }
}

@Configuration
@Profile("prod & (eu | us)")                 // expressions: !, &, |  (use parentheses
class RegionalMonitoringConfig { ... }       //  when mixing & and |)

@Component
@Profile("default")                          // active only when NO profile is active
class DevDataSeeder { ... }

@Profile({"dev", "test"})                    // a list means OR: dev or test
@Component
class FakePaymentGateway implements PaymentGateway { ... }
