class Config {
    static final Map<String, String> DEFAULTS;
    static {                               // runs once, when the class is initialized
        DEFAULTS = Map.of("timeout", "30s");
        System.out.println("static init");
    }

    final String name;
    {                                      // instance initializer: runs per object
        System.out.println("instance init");
    }

    Config(String name) {
        this.name = name;                  // final field assigned exactly once
        System.out.println("constructor");
    }
}

new Config("a");   // static init, instance init, constructor
new Config("b");   // instance init, constructor
