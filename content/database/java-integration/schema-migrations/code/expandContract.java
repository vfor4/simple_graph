// Renaming column "name" to "full_name" without downtime (old and new app versions run together
// during a rolling deploy, so every step must work with BOTH versions)

// Release 1 - EXPAND
// V10__add_full_name.sql
ALTER TABLE users ADD COLUMN full_name text;                 // nullable, instant
// app v1: writes BOTH name and full_name, reads name

// V11__backfill_full_name.sql  (in batches for big tables, see the pitfall)
UPDATE users SET full_name = name WHERE full_name IS NULL;

// Release 2 - MIGRATE
// app v2: reads full_name, still writes both (v1 pods may still be running)

// Release 3 - CONTRACT
// app v3: stops writing name
// V12__drop_name.sql
ALTER TABLE users DROP COLUMN name;

// A direct "ALTER TABLE users RENAME COLUMN name TO full_name" breaks every running
// old instance the moment the migration runs.
