// The client stopped waiting (deadline passed, user left): stop working for it.
@Override
public void buildReport(ReportRequest request, StreamObserver<Report> responseObserver) {
    for (Section section : request.getSectionsList()) {
        if (Context.current().isCancelled()) {         // true after the deadline or a client cancel
            return;                                    // nobody will read the result
        }
        reports.add(render(section));                  // slow work
    }
    responseObserver.onNext(reports.build());
    responseObserver.onCompleted();
}
