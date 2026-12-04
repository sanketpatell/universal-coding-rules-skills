---
id: lang-php
title: PHP Guardrails
description: Modern PHP (8.2+) standards covering strict_types, typed properties, PDO prepared statements, and static analysis hygiene.
scope: language
language: php
globs: ["**/*.php"]
alwaysApply: false
---

# PHP Guardrails

## Type Safety & Modern PHP
- Start every PHP file with `declare(strict_types=1);`.
- Declare explicit parameter types, return types, and typed properties (use `readonly` classes/properties and constructor promotion where appropriate).
- Use `enum` for fixed sets of domain values instead of magic strings or integer constants.
- Always use strict comparisons (`===` / `!==`).

## Security & Error Handling
- Use PDO/ORM prepared statements with bound parameters—never concatenate user input into SQL.
- Escape all HTML output via the templating engine (Blade/Twig) or `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')`.
- Throw specific domain exceptions and preserve previous exceptions (`new DomainException('...', 0, $e)`); never suppress errors with `@`.

## Verification
- Run `vendor/bin/phpunit` (or `pest`) and static analysis (`phpstan` / `psalm`) before claiming completion.
