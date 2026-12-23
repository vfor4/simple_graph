// Old reader, built from:  message User { string name = 1; }
// New writer, built from:  message User { string name = 1; string email = 2; }
byte[] fromNewWriter = User.newBuilder()
        .setName("Ana").setEmail("ana@example.com").build().toByteArray();

// The old reader does not know field 2. It skips it instead of failing,
// and keeps it as an unknown field, so re-serializing the message keeps the email.
OldUser user = OldUser.parseFrom(fromNewWriter);
user.getName();                       // "Ana"
user.getUnknownFields().hasField(2);  // true

// A new reader given old bytes: field 2 is missing, so it reads the default.
User fromOld = User.parseFrom(OldUser.newBuilder().setName("Bo").build().toByteArray());
fromOld.getEmail();                   // "" (proto3 default), not null
