// Declarative partitioning (PostgreSQL 10+): the parent table holds no rows itself
CREATE TABLE events (
    id         bigint GENERATED ALWAYS AS IDENTITY,
    tenant_id  bigint NOT NULL,
    created_at timestamptz NOT NULL,
    payload    jsonb,
    PRIMARY KEY (id, created_at)          // the partition key MUST be part of PK/unique constraints
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_11 PARTITION OF events
    FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');   // lower bound inclusive, upper exclusive
CREATE TABLE events_2026_12 PARTITION OF events
    FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
CREATE TABLE events_default PARTITION OF events DEFAULT;  // catches rows outside all ranges

CREATE INDEX ON events (tenant_id, created_at);   // created on every partition automatically

// The application keeps using "events": INSERT routes rows, SELECT reads the right partitions.
// Create future partitions ahead of time (pg_partman, or a scheduled job).
