Object value = null;

// Without case null, a switch throws NullPointerException on null,
// even if it has a default
String a = switch (value) {
    case String s -> "string";
    default       -> "other";
};                                   // NullPointerException

// With case null, null is just another case
String b = switch (value) {
    case null     -> "missing";
    case String s -> "string";
    default       -> "other";
};                                   // "missing"

// null and default can share an arm
String c = switch (value) {
    case String s       -> "string";
    case null, default  -> "missing or other";
};
