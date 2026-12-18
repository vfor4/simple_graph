String s = "hello";
s.toUpperCase();            // returns a new String; s is unchanged
s.concat(" world");         // same: result is thrown away
System.out.println(s);      // hello

s = s.toUpperCase();        // reassign to keep the result
System.out.println(s);      // HELLO
