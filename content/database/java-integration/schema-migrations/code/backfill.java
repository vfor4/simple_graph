// BAD: one UPDATE over 50 million rows
UPDATE users SET full_name = name;
// one huge transaction: locks every row for minutes, creates 50M dead tuples at once,
// blocks VACUUM, and replicas fall behind

// GOOD: small batches, each its own transaction (a Java job or a loop in a DO block / procedure)
UPDATE users SET full_name = name
WHERE id IN (SELECT id FROM users WHERE full_name IS NULL LIMIT 5000);
// repeat until 0 rows are updated, with a short pause between batches

// Long data migrations often belong in an application job, not in a startup migration:
// startup migrations block the deploy (and the readiness probe) until they finish.
