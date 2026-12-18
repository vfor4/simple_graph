// Producer: we only READ numbers from src -> extends
static double sum(Collection<? extends Number> src) {
    double total = 0;
    for (Number n : src) total += n.doubleValue();
    return total;
}

// Consumer: we only WRITE integers into dst -> super
static void fill(List<? super Integer> dst, int count) {
    for (int i = 0; i < count; i++) dst.add(i);
}

sum(List.of(1, 2, 3));            // List<Integer> works
sum(List.of(1.5, 2.5));           // List<Double> works
fill(new ArrayList<Number>(), 3); // List<Number> works
fill(new ArrayList<Object>(), 3); // List<Object> works
