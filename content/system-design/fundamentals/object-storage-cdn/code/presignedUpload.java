// The API never receives the file. It returns a short-lived URL that lets the
// client PUT one specific object directly into S3 (AWS SDK for Java v2).
@PostMapping("/uploads")
public UploadTicket createUpload(@RequestBody UploadRequest req, Principal user) {
    if (req.size() > MAX_SIZE) throw new PayloadTooLargeException();

    String key = "uploads/" + user.getName() + "/" + UUID.randomUUID();
    uploads.save(new Upload(key, user.getName(), req.fileName(), Status.INITIATED));

    PutObjectRequest put = PutObjectRequest.builder()
            .bucket(BUCKET).key(key).contentType(req.contentType())
            .build();
    PresignedPutObjectRequest presigned = presigner.presignPutObject(
            PutObjectPresignRequest.builder()
                    .signatureDuration(Duration.ofMinutes(15))   // SigV4 maximum is 7 days
                    .putObjectRequest(put)
                    .build());

    return new UploadTicket(key, presigned.url().toString());
}
// Then: the client uploads, calls POST /uploads/{key}/complete (or S3 sends an
// event), and the server verifies the object and starts async processing.
