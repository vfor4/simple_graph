class Printer {
    void print(Object o)  { System.out.println("Object"); }
    void print(String s)  { System.out.println("String"); }
    void print(Integer i) { System.out.println("Integer"); }
    void print(long l)    { System.out.println("long"); }
    void print(int... xs) { System.out.println("varargs"); }
}

Printer p = new Printer();
Object o = "text";
p.print(o);          // Object: chosen from the declared type, not the runtime type
p.print("text");     // String
p.print(5);          // long: widening (phase 1) beats boxing to Integer (phase 2)
p.print();           // varargs
// p.print(null);    // compile error: String and Integer are both applicable,
                     // and neither is more specific
