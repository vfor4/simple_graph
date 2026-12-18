Optional<User> findByEmail(String email) {               // return type: may be absent
    return Optional.ofNullable(users.get(email));
}

String city = findByEmail(email)
        .map(User::address)                              // Optional<Address>
        .map(Address::city)                              // Optional<String>
        .orElse("Unknown");

User user = findByEmail(email)
        .orElseThrow(() -> new NotFoundException(email));

findByEmail(email).ifPresentOrElse(
        u -> mailer.send(u),
        () -> log.info("no user for {}", email));
