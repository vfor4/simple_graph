// Error: CharSequence matches every String, so the String case can never run
switch (obj) {
    case CharSequence cs -> ...;
    case String s        -> ...;     // error: this case label is dominated
    default              -> ...;
}

// Error: the unguarded case matches every Integer the guarded one would
switch (obj) {
    case Integer i               -> ...;
    case Integer i when i > 100  -> ...;     // error: dominated
    default                      -> ...;
}

// Correct: most specific first, guarded before unguarded, default last
switch (obj) {
    case Integer i when i > 100  -> ...;
    case Integer i               -> ...;
    case String s                -> ...;
    case CharSequence cs         -> ...;
    default                      -> ...;
}
