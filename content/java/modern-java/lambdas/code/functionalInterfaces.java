Supplier<UUID> newId        = UUID::randomUUID;          // () -> T
Consumer<String> print      = System.out::println;      // T -> void
Function<String, Integer> length = String::length;      // T -> R
Predicate<String> isEmpty   = String::isEmpty;          // T -> boolean
BiFunction<Integer, Integer, Integer> add = Integer::sum;
UnaryOperator<String> upper = String::toUpperCase;      // T -> T
IntBinaryOperator max       = Math::max;                 // primitive specialization

@FunctionalInterface
interface Validator<T> {
    boolean validate(T value);                           // exactly one abstract method

    default Validator<T> and(Validator<T> other) {      // defaults are allowed
        return v -> validate(v) && other.validate(v);
    }
}
