// orElse ALWAYS evaluates its argument, even when a value is present
User u1 = cache.find(id).orElse(loadFromDatabase(id));        // queries every time

// orElseGet only calls the supplier when the Optional is empty
User u2 = cache.find(id).orElseGet(() -> loadFromDatabase(id));
