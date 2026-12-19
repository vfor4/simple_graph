// application.properties (inside the jar)
app.mode=from-properties

// Same key from three sources; higher wins:
//   java -jar app.jar                                   -> from-properties
//   APP_MODE=from-env java -jar app.jar                 -> from-env
//   APP_MODE=from-env java -jar app.jar --app.mode=cli  -> cli

// Simplified order, highest first:
//   1. command-line arguments (--key=value)
//   2. Java system properties (-Dkey=value)
//   3. OS environment variables (APP_MODE)
//   4. application-{profile}.properties, then application.properties, outside the jar
//   5. application-{profile}.properties, then application.properties, inside the jar
//   6. @PropertySource and default properties
