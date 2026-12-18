public abstract class Importer {
    private final Clock clock;                   // state an interface cannot hold
    protected int imported;

    protected Importer(Clock clock) {            // constructors are allowed
        this.clock = clock;
    }

    public final ImportResult run(Path file) {   // template method: fixed algorithm
        Instant start = clock.instant();
        for (String line : read(file)) {
            save(parse(line));                   // steps supplied by subclasses
            imported++;
        }
        return new ImportResult(imported, Duration.between(start, clock.instant()));
    }

    protected abstract Record parse(String line);
    protected abstract void save(Record record);

    private List<String> read(Path file) { /* ... */ return List.of(); }
}
