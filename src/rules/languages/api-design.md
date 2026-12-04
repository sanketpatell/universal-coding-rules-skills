---
id: lang-api-design
title: Web Services & API Design Guardrails
description: Standards for REST, GraphQL, and gRPC web services covering contracts, idempotency, pagination, error envelopes, and resilience.
scope: language
language: api-design
globs: ["**/routes/**", "**/controllers/**", "**/handlers/**", "**/api/**", "**/*.openapi.*", "**/*.proto", "**/*.graphql"]
alwaysApply: false
---

# Web Services & API Design Guardrails

## Contracts & Versioning
- Validate every incoming request (path, query, headers, body) against an explicit schema at the transport boundary; reject invalid payloads with `400`/`422` and field-level details.
- Return a consistent, structured error envelope (e.g., `{ code, message, requestId, details }`)—never leak stack traces or raw database errors to clients.
- Preserve backward compatibility on existing endpoints; introduce breaking changes under a new version or additive fields.

## HTTP Semantics & Reliability
- Use accurate status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `429`, `500`, `503`).
- Make `GET`, `PUT`, and `DELETE` idempotent; support `Idempotency-Key` headers for retryable `POST` mutations (payments, orders, webhooks).
- Paginate all list endpoints with bounded `limit`/`cursor` defaults—never return unbounded result sets.
- Set explicit timeouts on all outbound HTTP/RPC/DB calls and propagate correlation/request IDs for observability.

## Operations
- Expose lightweight `/health` (liveness) and `/ready` (readiness) endpoints and handle `SIGTERM` for graceful shutdown.
