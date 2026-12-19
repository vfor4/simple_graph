public class Outer {
    private int secret = 42;

    class UsesOuter { int read() { return secret; } }   // reads a private field of Outer
    class Ignores   { int one()  { return 1; } }        // never uses Outer.this
}

// javap -p output:
//
// Compiled for Java 10 and earlier: private access needs a synthetic accessor in Outer
//   static int access$000(Outer);
//
// Java 11+ (JEP 181, nestmates): no accessor; Outer's class file lists its nest instead
//   NestMembers: Outer$UsesOuter, Outer$Ignores
//
// The hidden reference to the enclosing instance:
//   Outer$UsesOuter:  final Outer this$0;   Outer$UsesOuter(Outer);
//   Outer$Ignores:    javac 17 keeps this$0; javac 25 omits it, because it is never used
//                     (the constructor still takes an Outer)
