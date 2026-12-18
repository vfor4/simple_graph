// Broken: subtraction overflows for large values of opposite sign
Comparator<Integer> broken = (a, b) -> a - b;
broken.compare(Integer.MIN_VALUE, 1);   // positive! MIN_VALUE - 1 wraps around

// Correct
Comparator<Integer> correct = Integer::compare;
