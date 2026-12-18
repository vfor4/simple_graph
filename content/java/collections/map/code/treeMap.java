NavigableMap<LocalDate, BigDecimal> prices = new TreeMap<>();
prices.put(LocalDate.of(2025, 1, 1), new BigDecimal("10.00"));
prices.put(LocalDate.of(2025, 6, 1), new BigDecimal("12.00"));
prices.put(LocalDate.of(2026, 1, 1), new BigDecimal("13.50"));

// Which price was valid on 2025-09-15?
prices.floorEntry(LocalDate.of(2025, 9, 15)).getValue();   // 12.00

prices.headMap(LocalDate.of(2026, 1, 1));    // entries before 2026
prices.firstKey();                           // 2025-01-01
