class ConfigHolder {
    private volatile Config current = Config.load();   // Config is immutable

    // Writer: builds a complete new object, then publishes it with one write
    void reload() {
        current = Config.load();
    }

    // Readers: always see a fully constructed Config, never a half-built one
    Config get() {
        return current;
    }
}
