String a = "java";                 // literal: from the string pool
String b = "java";                 // same pooled object
String c = new String("java");     // a new object on the heap
String d = c.intern();             // the pooled instance

a == b;          // true
a == c;          // false
a == d;          // true
a.equals(c);     // true: always compare content with equals
