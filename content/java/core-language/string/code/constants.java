String ab = "ab";

String s1 = "a" + "b";             // constant expression: folded at compile time
s1 == ab;                          // true

final String a = "a";              // constant variable
String s2 = a + "b";               // still a constant expression
s2 == ab;                          // true

String x = "a";                    // not final
String s3 = x + "b";               // built at runtime: a new object
s3 == ab;                          // false
s3.intern() == ab;                 // true
