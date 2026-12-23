// Client streaming: many requests in, one response out.
//   rpc Upload(stream Chunk) returns (UploadSummary);
@Override
public StreamObserver<Chunk> upload(StreamObserver<UploadSummary> summary) {
    return new StreamObserver<>() {           // the server hands back an observer for the client's messages
        long bytes = 0;
        public void onNext(Chunk chunk) {      // called once for each chunk the client sends
            bytes += chunk.getData().size();
        }
        public void onError(Throwable t) { }  // the client cancelled or failed: nothing to answer
        public void onCompleted() {           // the client is done sending: now answer, once
            summary.onNext(UploadSummary.newBuilder().setBytes(bytes).build());
            summary.onCompleted();
        }
    };
}

// Client (async stub): send the chunks, then say "done"
StreamObserver<Chunk> upload = asyncStub.upload(summaryObserver);
for (Chunk chunk : chunks) upload.onNext(chunk);
upload.onCompleted();
