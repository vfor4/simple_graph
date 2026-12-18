public record Team(String name, List<String> members) {
    public Team {
        members = List.copyOf(members);   // reassign the parameter: stored copy is immutable
    }
}

List<String> names = new ArrayList<>(List.of("Ann"));
Team team = new Team("core", names);
names.add("Bob");
team.members();        // [Ann]: unaffected
team.members().add("Eve");   // UnsupportedOperationException
