String s1 = new String("java");
String s2 = new String("java");
s1 == s2;           // false: two objects
s1.equals(s2);      // true: same characters

Integer i1 = 127, i2 = 127;
i1 == i2;           // true: Integer.valueOf caches -128..127
Integer j1 = 128, j2 = 128;
j1 == j2;           // false by default: two objects
j1.equals(j2);      // true

int[] a1 = {1, 2}, a2 = {1, 2};
a1.equals(a2);              // false: arrays use Object.equals (identity)
Arrays.equals(a1, a2);      // true
