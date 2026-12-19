// Before: one fat interface; a simple printer must fake the rest
interface MultiFunctionDevice {
    void print(Document d);
    void scan(Document d);
    void fax(Document d);
}

class BasicPrinter implements MultiFunctionDevice {
    public void print(Document d) { /* prints */ }
    public void scan(Document d) { throw new UnsupportedOperationException(); }
    public void fax(Document d)  { throw new UnsupportedOperationException(); }
}

// After: small role interfaces; each client depends only on what it uses
interface Printer         { void print(Document d); }
interface DocumentScanner { void scan(Document d); }

class SimplePrinter implements Printer { public void print(Document d) { /* ... */ } }

class OfficeMachine implements Printer, DocumentScanner {
    public void print(Document d) { /* ... */ }
    public void scan(Document d)  { /* ... */ }
}

class ReportJob {
    private final Printer printer;             // works with both machines
    ReportJob(Printer printer) { this.printer = printer; }
}
