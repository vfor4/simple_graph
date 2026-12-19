// Effective Java, Item 50
public final class Period {
    private final Date start;
    private final Date end;

    public Period(Date start, Date end) {
        this.start = new Date(start.getTime());   // copy first...
        this.end = new Date(end.getTime());
        if (this.start.compareTo(this.end) > 0)   // ...then validate the copies
            throw new IllegalArgumentException(this.start + " after " + this.end);
    }

    public Date start() { return new Date(start.getTime()); }   // copy on the way out too
    public Date end()   { return new Date(end.getTime()); }
}

// Without the copies, callers could change the "immutable" Period:
Date end = new Date();
Period p = new Period(new Date(), end);
end.setTime(0);          // would move p's end before its start
p.end().setTime(0);      // same attack through the getter

// Better: use immutable types such as Instant or LocalDate, and no copies are needed.
