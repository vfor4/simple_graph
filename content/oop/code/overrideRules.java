class Repository {
    protected Object find(long id) throws IOException { return null; }
}

class UserRepository extends Repository {
    @Override
    public User find(long id) {   // OK: wider access, covariant return,
        return new User(id);      //     narrower (here: no) checked exceptions
    }
}

// Not allowed when overriding:
//   private User find(long id)                 weaker access
//   User find(long id) throws Exception        broader checked exception
//   String find(long id)                       return type not a subtype
