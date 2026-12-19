// Only 1% of jobs are PENDING, and only those are queried by the worker
CREATE INDEX idx_jobs_pending ON jobs (created_at) WHERE status = 'PENDING';

SELECT * FROM jobs WHERE status = 'PENDING' ORDER BY created_at LIMIT 100;   // uses it: small and hot
SELECT * FROM jobs WHERE status = 'DONE' ...                                  // cannot use it

// Unique only among active rows (soft delete):
CREATE UNIQUE INDEX uq_users_email_active ON users (lower(email)) WHERE deleted_at IS NULL;
// a deleted user's email can be registered again

// The query must imply the index predicate: WHERE status = ? with a bind parameter
// does not match "status = 'PENDING'" in a generic plan. Write the literal in the query.
