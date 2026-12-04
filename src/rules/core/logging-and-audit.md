---
id: logging-and-audit
title: Centralized Logging, Toggleable Logger & Audit Trails
description: Enforce a shared toggleable logger utility (on/off and log levels), structured log files with rotation on backend, clean release builds on web/mobile, and immutable audit logs.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Centralized Logging, Toggleable Logger & Audit Trails

Never scatter raw `console.log`, `print()`, `fmt.Println()`, `System.out.println()`, or `Log.d()` calls across application code. Route all diagnostics through a single configurable logger utility.

## 1. Shared Toggleable Logger Utility (Backend, Web & Mobile)
- **Single reusable logger module:** Wrap logging in one shared utility (e.g., `shared/logger` or `lib/logger`) imported everywhere.
- **Config-driven On/Off & Levels:** Control logging via environment/runtime config (`LOG_ENABLED=true|false`, `LOG_LEVEL=debug|info|warn|error|silent`) so verbose logging can be toggled on or off without modifying code.
- **Automatic redaction:** Redact passwords, tokens, API keys, authorization headers, and sensitive PII inside the logger utility itself so callers cannot accidentally leak secrets.

## 2. Backend Structured Logs & Log Files
- Emit structured JSON logs containing `timestamp`, `level`, `module`, `message`, and `requestId`/`correlationId`.
- When writing to **log files** on servers or background workers, separate error/audit streams, configure size- or time-based **log rotation and retention caps** (prevent disk exhaustion), and support `stdout`/`stderr` in containerized environments.

## 3. Audit Logs (Security & Business-Critical Events)
- Maintain a dedicated **audit logger** for sensitive actions: authentication (login, logout, failed attempts, password resets), authorization/role changes, sensitive data access/exports, billing/payments, and destructive deletes.
- Every audit entry must record: `timestamp`, `actorId`, `action`, `resourceType`, `resourceId`, `outcome` (`success` | `failure`), and request metadata (`requestId`, `ip`)—never raw secrets.
- **Always-on audit trail:** Disabling debug/application logs (`LOG_ENABLED=false`) must **never** disable required security audit logs.

## 4. Web & Mobile Release Hygiene
- **Web:** Keep production browser consoles clean; gate `debug`/`info` output behind `DEV` / `LOG_ENABLED` flags and forward unhandled errors to structured telemetry.
- **Mobile (iOS, Android, Flutter, React Native):** Gate verbose logs to debug builds only (`#if DEBUG`, `BuildConfig.DEBUG`, `kDebugMode`, `__DEV__`), disable raw console/logcat output in release builds, and sanitize diagnostic breadcrumbs before uploading crash reports.
