public final class Team {
    private final List<String> members;

    public Team(List<String> members) {
        this.members = List.copyOf(members);   // caller cannot change our list later
    }

    public List<String> members() {
        return members;                        // immutable: safe to hand out
    }
}
