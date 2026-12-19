record Team(String name, List<String> members) { }

List<String> people = new ArrayList<>(List.of("An"));
Team team = new Team("core", people);
people.add("Binh");
System.out.println(team.members());   // [An, Binh]: the field points to the caller's list
team.members().clear();               // and anyone can change it

// Fix: copy in the compact constructor
record SafeTeam(String name, List<String> members) {
    SafeTeam {
        members = List.copyOf(members);   // unmodifiable snapshot; also rejects null elements
    }
}
