public record Version(int major, int minor) implements Comparable<Version> {
    @Override
    public int compareTo(Version other) {
        int byMajor = Integer.compare(major, other.major);   // never subtract
        return byMajor != 0 ? byMajor : Integer.compare(minor, other.minor);
    }
}

List<Version> versions = new ArrayList<>(List.of(new Version(2, 0), new Version(1, 5)));
Collections.sort(versions);            // uses compareTo: [1.5, 2.0]
