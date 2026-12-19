// Old switch statement: falls through, needs break, returns nothing
int days;
switch (month) {
    case FEBRUARY:
        days = 28;
        break;
    case APRIL: case JUNE: case SEPTEMBER: case NOVEMBER:
        days = 30;
        break;
    default:
        days = 31;
}

// Switch expression (Java 14): -> arms never fall through, the switch has a value
int daysInMonth = switch (month) {
    case FEBRUARY -> 28;
    case APRIL, JUNE, SEPTEMBER, NOVEMBER -> 30;
    default -> 31;
};

// A block arm returns its value with yield
String label = switch (status) {
    case OK -> "ok";
    case FAILED -> {
        log.warn("failed");
        yield "error";
    }
};   // no default: all enum constants are covered
