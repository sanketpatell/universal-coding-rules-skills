---
id: lang-go
title: Go Idioms & Guardrails
description: Idiomatic Go conventions covering explicit error wrapping, small interfaces, context propagation, and concurrency safety.
scope: language
language: go
globs: ["**/*.go"]
alwaysApply: false
---

# Go Guardrails

## Error Handling
- Check every returned `error` explicitly; never discard errors with `_` unless documented why it is safe.
- Wrap errors with context using `fmt.Errorf("doing X for %s: %w", id, err)` so callers can inspect with `errors.Is` / `errors.As`.
- Reserve `panic` strictly for unrecoverable programmer bugs during initialization; return `error` for all runtime failures.

## Interfaces & Design
- Keep interfaces small (1–3 methods) and define them at the **consumer**, not the producer.
- Accept interfaces, return concrete structs.
- Prefer composition and explicit dependency injection via constructors (`NewService(repo Repo)`) over package-level globals.

## Context & Concurrency
- Pass `context.Context` as the first parameter (`ctx context.Context`) for all I/O, RPC, and cancellable operations; never store `ctx` in a struct.
- Every goroutine must have a clear termination path (via `ctx.Done()`, channel close, or `errgroup.Group`) to prevent leaks.
- Always `defer` resource cleanup (`rows.Close()`, `resp.Body.Close()`) immediately after checking the creation error.

## Verification
- Run `go test -race ./...` and `go vet ./...` before claiming completion.
