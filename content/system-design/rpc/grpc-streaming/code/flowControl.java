// Backpressure on a server stream: write only while the transport can take more.
@Override
public void download(DownloadRequest request, StreamObserver<Chunk> responseObserver) {
    var call = (ServerCallStreamObserver<Chunk>) responseObserver;
    ChunkReader chunks = storage.open(request.getFileId());
    AtomicBoolean done = new AtomicBoolean();

    call.setOnCancelHandler(chunks::close);             // client gone: stop and free the file
    call.setOnReadyHandler(() -> {                      // runs whenever the buffers have room again
        while (call.isReady() && chunks.hasNext()) {    // isReady() false = buffers full: stop for now
            call.onNext(chunks.next());
        }
        if (!chunks.hasNext() && done.compareAndSet(false, true)) {
            chunks.close();
            call.onCompleted();
        }
    });
}
