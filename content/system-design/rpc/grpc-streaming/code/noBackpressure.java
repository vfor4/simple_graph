// WRONG: writes as fast as the disk can read, whatever the client can take.
@Override
public void download(DownloadRequest request, StreamObserver<Chunk> responseObserver) {
    for (Chunk chunk : storage.readAll(request.getFileId())) {
        responseObserver.onNext(chunk);   // never blocks: a slow client makes these pile up in memory
    }
    responseObserver.onCompleted();
}
