Map<String, Integer> stock = new HashMap<>();

int count = stock.get("pear");          // NullPointerException: null unboxed to int

Integer maybe = null;
boolean flag = true;
Integer result = flag ? maybe : 0;      // NullPointerException too:
                                        // with an int operand, the ?: result type
                                        // is int, so maybe is unboxed

int safe = stock.getOrDefault("pear", 0);   // no null to unbox
