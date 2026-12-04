---
id: security-hygiene
title: Security Hygiene
description: Enforce zero hardcoded secrets, parameterized queries, strict input validation at system boundaries, and safe dependency hygiene.
scope: core
globs: ["**/*"]
alwaysApply: true
---

# Security Hygiene

Treat all external input as untrusted and assume any committed secret is permanently compromised.

## Mandatory Guardrails

1. **Zero hardcoded secrets.** Never commit API keys, tokens, passwords, private keys, or connection strings with credentials. Load secrets from environment variables or a secret manager, and provide `.env.example` placeholders only.
2. **Parameterized queries only.** Never interpolate or concatenate user-controlled values into SQL, NoSQL, LDAP, GraphQL, or shell commands. Use prepared statements, query builders with bound parameters, or argument arrays (`execFile` / `spawn` with `shell: false`).
3. **Validate at every system boundary.** Validate and sanitize all HTTP params, headers, bodies, CLI arguments, file paths, and environment variables before use. Reject unexpected shapes with explicit 4xx/validation errors.
4. **Prevent path traversal and SSRF.** Normalize and verify resolved file paths stay within the intended base directory. Validate outbound URLs against an allowlist or block private/metadata IP ranges when fetching user-supplied URLs.
5. **Safe output encoding.** Prevent XSS by using framework auto-escaping; never pass untrusted input into `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `new Function`.
6. **Dependency discipline.** Prefer standard library or existing project dependencies over adding new packages. When adding a dependency, verify the exact package name, maintenance status, and pin compatible versions.
7. **Least privilege & safe defaults.** Never log secrets, PII, or full authorization headers. Default to denying access when authentication or authorization checks fail.
