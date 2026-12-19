// A job queue in PostgreSQL: several workers, each job processed once

// Each worker runs:
BEGIN;
SELECT id, payload FROM jobs
WHERE status = 'PENDING'
ORDER BY created_at
LIMIT 10
FOR UPDATE SKIP LOCKED;          // skip rows other workers have locked, no waiting
// process the jobs...
UPDATE jobs SET status = 'DONE' WHERE id = ANY(:ids);
COMMIT;

// Without SKIP LOCKED: all workers pick the same first 10 rows and wait in line.
// With it: worker A gets jobs 1-10, worker B gets 11-20, at the same time.
// If a worker crashes, its transaction rolls back and the jobs become visible again.
