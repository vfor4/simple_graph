class Base {
    Base() {
        describe();                  // overridable call in a constructor
    }
    void describe() { System.out.println("Base"); }
}

class Derived extends Base {
    private final List<String> tags = new ArrayList<>();

    @Override void describe() {
        System.out.println(tags.size());      // tags is still null here
    }
}

new Derived();   // NullPointerException: Base() runs before Derived's fields are set

// Note: a final field initialized with a compile-time constant, such as
// final String label = "x", is inlined by the compiler and would not be null.
