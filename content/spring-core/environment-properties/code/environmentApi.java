@Service
class ExportService {
    private final Environment env;

    ExportService(Environment env) { this.env = env; }

    void export() {
        String dir = env.getProperty("export.dir");                  // null if missing
        int batch = env.getProperty("export.batch", Integer.class, 500);  // typed + default
        String key = env.getRequiredProperty("export.api-key");      // throws if missing
        boolean prod = env.matchesProfiles("prod");                  // profile check
    }
}

// The Environment searches an ordered list of PropertySources; the first match wins.
// StandardEnvironment (plain Spring, non-web):
//   1. JVM system properties   (-Dexport.dir=/data)
//   2. OS environment variables (EXPORT_DIR=/data also matches "export.dir":
//                                dots and dashes become underscores, upper case)
// Spring Boot adds command-line args, application.properties and more on top.

// Adding your own source with the highest priority:
ConfigurableEnvironment environment = context.getEnvironment();
environment.getPropertySources().addFirst(new MapPropertySource("overrides",
        Map.of("export.batch", 1000)));
