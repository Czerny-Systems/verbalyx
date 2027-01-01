-- Purpose: Verbalyx PostgreSQL schema, migration 0001 (snapshot-per-collection store).
-- Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
-- The API applies this exact DDL idempotently at startup (PostgresVerbalyxStore), so running it
-- by hand is optional; do so when your platform requires migrations outside the application:
--   psql "$DATABASE_URL" -f db/migrations/0001_snapshot_store.sql
-- Each IVerbalyxStore collection (users, lessons, duels, ...) is one row: a stable collection
-- name plus its JSONB snapshot, upserted transactionally after every mutating request.
-- Rollback: DROP TABLE verbalyx_snapshots; DROP TABLE verbalyx_schema_migrations;
-- (dropping the tables destroys all persisted Verbalyx state; back up first).

CREATE TABLE IF NOT EXISTS verbalyx_schema_migrations (
    version text PRIMARY KEY,
    applied_utc timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS verbalyx_snapshots (
    collection text PRIMARY KEY,
    payload jsonb NOT NULL,
    updated_utc timestamptz NOT NULL DEFAULT now()
);

INSERT INTO verbalyx_schema_migrations (version) VALUES ('0001_snapshot_store')
ON CONFLICT (version) DO NOTHING;
