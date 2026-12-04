---
id: lang-sql
title: SQL & Database Migrations Guardrails
description: Safe SQL and schema migration practices covering parameterized queries, indexing, transactions, and zero-downtime migrations.
scope: language
language: sql
globs: ["**/*.sql", "**/migrations/**", "**/prisma/**"]
alwaysApply: false
---

# SQL & Database Guardrails

## Query Safety & Performance
- Always use parameterized queries / bind variables—never interpolate user input into SQL strings.
- Select only required columns instead of `SELECT *` in application queries.
- Prevent N+1 query patterns by using joins, `IN (...)` batching, or DataLoader/eager loading.
- Ensure `WHERE`, `JOIN`, and `ORDER BY` columns on large tables are backed by appropriate indexes.

## Transactions & Integrity
- Wrap multi-step state mutations in explicit database transactions with clear rollback on error.
- Enforce data invariants at the database layer with `NOT NULL`, `UNIQUE`, `CHECK`, and foreign-key constraints—not only in application code.

## Safe Migrations
- Treat migrations as append-only once applied in shared environments; never edit historical migration files.
- Prefer backward-compatible, expand-and-contract migrations (add nullable column → backfill → enforce `NOT NULL` → drop old column) to avoid downtime.
- Include explicit rollback (`DOWN`) steps or a documented recovery plan for destructive changes.
