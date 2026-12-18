// If the BufferedReader constructor failed, the FileReader would leak.
// Declaring each resource separately guarantees each one is closed:
try (FileReader fr = new FileReader(file);
     BufferedReader br = new BufferedReader(fr)) {
    return br.readLine();
}

// Streams that hold resources must be closed too:
try (Stream<String> lines = Files.lines(path)) {
    return lines.filter(l -> l.startsWith("ERROR")).count();
}
