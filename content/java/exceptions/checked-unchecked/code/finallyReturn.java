static int value() {
    try {
        return 1;
    } finally {
        return 2;          // overrides the try's return (and would discard an exception)
    }
}
value();   // 2

static int counter() {
    int x = 1;
    try {
        return x;          // the value 1 is saved here
    } finally {
        x = 5;             // changes the variable, not the saved return value
    }
}
counter();   // 1
