List<String> strings = new ArrayList<>();
List<Integer> numbers = new ArrayList<>();

strings.getClass() == numbers.getClass();   // true: both are just ArrayList

// After erasure the compiler inserts casts:
//   String s = strings.get(0);
// becomes
//   String s = (String) strings.get(0);

class Box<T extends Comparable<T>> {
    T value;          // erased to its bound: Comparable value;
}
