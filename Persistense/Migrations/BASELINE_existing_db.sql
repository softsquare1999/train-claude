-- =============================================================================
-- EF Core Migrations — baseline / reconcile for the EXISTING database
-- =============================================================================
-- Background:
--   * The DAD tables (demo_tmp, su_attachment, sequences) already exist — created
--     manually / by an earlier migration.
--   * The DB's "__EFMigrationsHistory" already contains ONE row:
--         20260626080231_InitDemoTmp
--     whose migration source files were NEVER committed to git (unrecoverable orphan).
--   * This repo now has a single InitialCreate migration that captures the FULL current
--     schema (demo_tmp + su_attachment). It is the canonical baseline going forward.
--
-- This script reconciles the DB's migration bookkeeping so it matches the repo.
-- It does NOT touch any table/data — only the __EFMigrationsHistory rows.
--
-- Run ONCE against the existing DB. The app schema is `rms`, so every object
-- below is schema-qualified (`rms."__EFMigrationsHistory"`). That makes the
-- script safe to run from ANY client (psql, DBeaver, DataGrip, ...) regardless
-- of the session search_path — you do NOT need `Search Path=rms` set first.
--     psql "...;Database=dad_rental" -f BASELINE_existing_db.sql
--
-- After this, the normal flow works:
--     dotnet ef migrations add <Name> --project Persistense --startup-project Web --configuration Release
--     dotnet ef database update      --project Persistense --startup-project Web --configuration Release
--
-- For a brand-new / EMPTY database, do NOT run this file — just run `database update`
-- (InitialCreate will build the whole schema).
-- =============================================================================

CREATE TABLE IF NOT EXISTS rms."__EFMigrationsHistory" (
    "MigrationId" character varying(150) NOT NULL,
    "ProductVersion" character varying(32) NOT NULL,
    CONSTRAINT "PK___EFMigrationsHistory" PRIMARY KEY ("MigrationId")
);

BEGIN;

-- Remove the orphan row (its migration source no longer exists anywhere).
DELETE FROM rms."__EFMigrationsHistory"
WHERE "MigrationId" = '20260626080231_InitDemoTmp';

-- Mark the canonical InitialCreate as already applied (tables already exist).
INSERT INTO rms."__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20260629083657_InitialCreate', '10.0.4')
ON CONFLICT ("MigrationId") DO NOTHING;

COMMIT;
