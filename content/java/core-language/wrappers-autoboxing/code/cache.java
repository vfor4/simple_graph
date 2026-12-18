Integer a = 127, b = 127;      // autoboxing calls Integer.valueOf(127)
a == b;                        // true: cached instance

Integer c = 128, d = 128;
c == d;                        // false by default: two objects
c.equals(d);                   // true
c.intValue() == d;             // true: d is unboxed, primitives compared

new Integer(5);                // deprecated (Java 9), marked for removal (Java 16)
Integer.valueOf(5);            // use this, or just autobox
