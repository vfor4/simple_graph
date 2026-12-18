List<Integer> ints = new ArrayList<>(List.of(1, 2));
// List<Number> nums = ints;        // compile error: generics are invariant

List<? extends Number> readOnly = ints;   // OK
Number first = readOnly.get(0);           // reading as Number is safe
// readOnly.add(3);                       // compile error: could be a List<Double>
readOnly.add(null);                       // only null can be added

List<? super Integer> writeOnly = new ArrayList<Number>();
writeOnly.add(42);                        // adding Integer is safe
Object o = writeOnly.get(0);              // reading gives only Object
