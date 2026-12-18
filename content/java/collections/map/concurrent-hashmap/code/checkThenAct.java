ConcurrentHashMap<String, Session> sessions = new ConcurrentHashMap<>();

// Broken: two threads can both see null and both create a session
if (!sessions.containsKey(user)) {
    sessions.put(user, new Session(user));
}

// Correct: one atomic operation
Session s = sessions.computeIfAbsent(user, Session::new);

// Also broken: get + put is not atomic, increments are lost
Map<String, Integer> counts = new ConcurrentHashMap<>();
counts.put(key, counts.getOrDefault(key, 0) + 1);
counts.merge(key, 1, Integer::sum);     // correct
