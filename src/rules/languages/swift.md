---
id: lang-swift
title: Swift & iOS Guardrails
description: Idiomatic Swift conventions covering safe optionals, value types, Swift Concurrency (async/await/actors), and adaptive SwiftUI.
scope: language
language: swift
globs: ["**/*.swift"]
alwaysApply: false
---

# Swift & iOS Guardrails

## Safety & Value Semantics
- Avoid force unwrapping (`!`) and `try!` in production code; use `guard let`, `if let`, `??`, or typed `throws`.
- Prefer `struct` and `enum` with associated values over `class` unless reference semantics or identity are required.
- Prevent retain cycles in escaping closures with `[weak self]`.

## Concurrency & UI
- Use Swift Concurrency (`async`/`await`, `Task`, `actor`) over legacy completion-handler pyramids; mark UI state mutations with `@MainActor`.
- Respect system light/dark appearance (semantic `Color` assets), Dynamic Type font scaling, and Safe Area insets across iPhone and iPad sizes.

## Verification
- Run `swift test` (or `xcodebuild test`) and `swiftlint` if configured before claiming completion.
