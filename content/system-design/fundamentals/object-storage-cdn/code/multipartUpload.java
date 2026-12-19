// Large files: S3 multipart upload. Parts are 5 MiB to 5 GiB (the last may be smaller),
// at most 10,000 parts per upload; each part can be uploaded and retried on its own.

// 1. Start the upload and get an uploadId.
String uploadId = s3.createMultipartUpload(CreateMultipartUploadRequest.builder()
        .bucket(BUCKET).key(key).build()).uploadId();

// 2. Give the client one presigned URL per part; it uploads parts in parallel
//    and keeps the ETag that S3 returns for each part.
URL partUrl = presigner.presignUploadPart(UploadPartPresignRequest.builder()
        .signatureDuration(Duration.ofHours(1))
        .uploadPartRequest(UploadPartRequest.builder()
                .bucket(BUCKET).key(key).uploadId(uploadId).partNumber(partNumber)
                .build())
        .build()).url();

// 3. To resume after a disconnect, ListParts shows which parts S3 already has.

// 4. Complete: S3 assembles the parts in part-number order into one object.
s3.completeMultipartUpload(CompleteMultipartUploadRequest.builder()
        .bucket(BUCKET).key(key).uploadId(uploadId)
        .multipartUpload(CompletedMultipartUpload.builder().parts(completedParts).build())
        .build());

// Unfinished uploads keep their parts (and you pay for them) until aborted:
// add a lifecycle rule with AbortIncompleteMultipartUpload, e.g. after 7 days.
