// The failure comes from outside the program, and the caller CAN react to it: checked.
Path saveUpload(InputStream in, String name) throws IOException {   // declared: callers must handle it
    Path target = uploadDir.resolve(name);
    Files.copy(in, target);   // disk full, permission denied, share offline -> IOException
    return target;
}

// The compiler forces the caller to decide what happens on failure
Response upload(InputStream in, String name) {
    try {
        saveUpload(in, name);
        return Response.created(name);
    } catch (FileAlreadyExistsException e) {        // a specific IOException: tell the user
        return Response.conflict("A file named " + name + " already exists");
    } catch (IOException e) {                       // anything else: log, then fall back
        log.warn("Upload {} failed", name, e);
        return Response.unavailable("Storage is unavailable, please try again later");
    }
}

// Can't recover here either? Don't catch it: add "throws IOException" and let a caller decide,
// or wrap it at the layer boundary: throw new StorageException("Upload failed", e);
