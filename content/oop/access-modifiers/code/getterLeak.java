// Getters do not make a class encapsulated
class LeakyTeam {
    private final List<String> members = new ArrayList<>();

    public List<String> getMembers() { return members; }   // hands out the internal list
}

leakyTeam.getMembers().clear();   // bypasses every rule the team wanted to enforce

// Encapsulated: expose operations that keep the invariant, and read-only data
class Team {
    private static final int MAX_SIZE = 10;
    private final List<String> members = new ArrayList<>();

    public void addMember(String name) {
        if (members.size() == MAX_SIZE) throw new IllegalStateException("team is full");
        members.add(name);
    }

    public List<String> members() { return Collections.unmodifiableList(members); }
}
