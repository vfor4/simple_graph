class Email {
    final String value;
    Email(String value) { this.value = value; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Email e && value.equals(e.value);
    }
    // hashCode() not overridden: falls back to the identity hash code
}

Set<Email> set = new HashSet<>();
set.add(new Email("a@x.io"));
set.add(new Email("a@x.io"));
set.size();                                   // 2 (almost always)
set.contains(new Email("a@x.io"));            // false (almost always)
