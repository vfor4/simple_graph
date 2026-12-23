// Server streaming: one request in, many responses out.
//   rpc StreamTimeline(TimelineRequest) returns (stream TimelineEvent);
@Override
public void streamTimeline(TimelineRequest request, StreamObserver<TimelineEvent> events) {
    events.onNext(snapshot(request.getChatId()));       // first: what exists now
    chats.subscribe(request.getChatId(), event -> {     // the subscriber calls this from one
        events.onNext(event);                           // thread at a time: then each change
    });
    // The method returns at once; the call stays open until onCompleted, onError or a cancel.
}

// Client: the blocking stub returns an Iterator that yields each response as it arrives
Iterator<TimelineEvent> timeline = stub.streamTimeline(request);
while (timeline.hasNext()) show(timeline.next());
