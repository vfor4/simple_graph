class Report {
    private final byte[] data = new byte[50_000_000];   // 50 MB

    class Summary {                     // inner class: holds a hidden reference to its Report
        String title() { return "Report of " + data.length + " bytes"; }
    }

    Summary summary() { return new Summary(); }
}

static final List<Report.Summary> RECENT = new ArrayList<>();

RECENT.add(new Report().summary());
// Our code no longer references the Report, but each Summary keeps it,
// and its 50 MB array, reachable through Report.this. Ten summaries: 500 MB.

// Fix: a static nested class that copies only what it needs
static final class ReportSummary {
    private final String title;
    ReportSummary(String title) { this.title = title; }
}
