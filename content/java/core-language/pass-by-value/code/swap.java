static void swap(Integer a, Integer b) {
    Integer tmp = a;
    a = b;                             // only the parameters are swapped
    b = tmp;
}

Integer x = 1, y = 2;
swap(x, y);
System.out.println(x + " " + y);       // 1 2

// Return the result instead, or swap inside a container:
static void swap(int[] pair) {
    int tmp = pair[0];
    pair[0] = pair[1];
    pair[1] = tmp;
}
