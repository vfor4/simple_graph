class Parent {
    String name = "parent";
    static String kind() { return "Parent.kind"; }
    String who() { return "Parent.who"; }
}

class Child extends Parent {
    String name = "child";                       // hides the field
    static String kind() { return "Child.kind"; }  // hides the static method
    @Override String who() { return "Child.who"; } // overrides
}

Parent p = new Child();
p.who();     // "Child.who"    instance methods: chosen by the runtime class
p.kind();    // "Parent.kind"  static methods: chosen by the declared type
p.name;      // "parent"       fields: chosen by the declared type
