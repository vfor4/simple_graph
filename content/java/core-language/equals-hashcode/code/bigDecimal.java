BigDecimal a = new BigDecimal("2.0");
BigDecimal b = new BigDecimal("2.00");

a.equals(b);        // false: equals also compares the scale (1 vs 2)
a.compareTo(b);     // 0: numerically equal

new HashSet<>(List.of(a, b)).size();   // 2
new TreeSet<>(List.of(a, b)).size();   // 1: TreeSet uses compareTo
