char[] password = console.readPassword("Password: ");
try {
    authenticate(password);
} finally {
    Arrays.fill(password, '\0');    // wipe it as soon as it is no longer needed
}
// A String cannot be wiped: it stays in memory until garbage collected.
