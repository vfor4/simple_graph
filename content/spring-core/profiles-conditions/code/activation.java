// Ways to activate profiles (comma-separated lists are allowed):
//   application.properties        spring.profiles.active=dev
//   command line                  java -jar app.jar --spring.profiles.active=prod,eu
//   JVM system property           -Dspring.profiles.active=prod
//   environment variable          SPRING_PROFILES_ACTIVE=prod
//   in code                       context.getEnvironment().setActiveProfiles("prod");
//   in tests                      @ActiveProfiles("test")

// Spring Boot: profile-specific files are loaded on top of application.properties
//   application.properties          shared values
//   application-prod.properties     overrides them when "prod" is active

// Spring Boot: profile groups, one name activates several profiles
//   spring.profiles.group.production[0]=proddb
//   spring.profiles.group.production[1]=prodmq
//   --spring.profiles.active=production  ->  production, proddb, prodmq

// Not allowed: spring.profiles.active inside application-prod.properties.
// It may only appear in documents that are not profile-specific.

@Component
class StartupInfo {
    StartupInfo(Environment env) {
        log.info("Active profiles: {}", Arrays.toString(env.getActiveProfiles()));
    }
}
