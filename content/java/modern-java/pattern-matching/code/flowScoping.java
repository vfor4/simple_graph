// Negated test with an early exit: s is in scope after the if
void print(Object obj) {
    if (!(obj instanceof String s)) {
        return;
    }
    System.out.println(s.toUpperCase());   // compiles
}

// || does not work: when the right side runs, the test has failed
if (obj instanceof String s || s.isEmpty()) { }   // error: cannot find symbol s

// Generic types: the type argument is erased and cannot be checked
if (obj instanceof List<String> list) { }          // error when obj is an Object
if (obj instanceof List<?> list) { }               // fine
