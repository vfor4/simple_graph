// 1. get() without checking: same as a NullPointerException, but NoSuchElementException
String name = findName(id).get();

// 2. isPresent + get: a null check in disguise
Optional<String> opt = findName(id);
if (opt.isPresent()) { use(opt.get()); }
findName(id).ifPresent(this::use);                // better

// 3. Optional fields and parameters
class Customer {
    private Optional<String> nickname;            // not Serializable, extra object
}
void register(Optional<String> referral) { }      // callers can still pass null

// 4. Returning null from a method declared to return Optional
Optional<User> find(long id) { return null; }     // defeats the purpose
