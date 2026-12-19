// B-tree (default): equality, ranges, sorting. The right choice ~90% of the time.
CREATE INDEX ON orders (created_at);

// Hash: equality only, no ordering. Rarely better than B-tree.
CREATE INDEX ON sessions USING hash (token);

// GIN: many values per row: JSONB, arrays, full-text search, trigrams
CREATE INDEX ON products USING gin (attributes jsonb_path_ops);   // WHERE attributes @> '{"color":"red"}'
CREATE INDEX ON users USING gin (email gin_trgm_ops);             // LIKE '%gmail%' (pg_trgm extension)

// GiST: geometric data, ranges, nearest-neighbour (PostGIS), exclusion constraints
CREATE INDEX ON bookings USING gist (during);                     // tstzrange overlaps (&&)

// BRIN: tiny index for huge tables whose physical order follows the column (append-only logs)
CREATE INDEX ON events USING brin (created_at);
