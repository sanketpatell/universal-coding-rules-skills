---
id: lang-angular
title: Angular Guardrails
description: Modern Angular conventions covering standalone components, signals, OnPush change detection, subscription cleanup, typed forms, and template accessibility.
scope: language
language: angular
globs: ["**/*.ts", "**/*.html"]
alwaysApply: false
---

# Angular Guardrails

## Components & State
- Use standalone components (the default since Angular 19). Do not add new NgModules for feature code.
- Prefer signals for component state: `signal()` for state, `computed()` for derived values, `input()` and `output()` for component I/O.
- Use `ChangeDetectionStrategy.OnPush` on every presentational component.
- Bridge observables into templates with `toSignal()` instead of subscribing in the component just to set a field.
- Use `inject()` for dependencies in new code.

## Subscriptions & Cleanup
- Every manual `.subscribe()` needs cleanup: use `takeUntilDestroyed()` (from `@angular/core/rxjs-interop`) or the `async` pipe.
- Clear `setTimeout`, `setInterval`, and DOM listeners in `DestroyRef.onDestroy()` or `ngOnDestroy`.

## Templates & Control Flow
- Use built-in control flow (`@if`, `@for`, `@switch`). Every `@for` needs a `track` expression that is unique per item (for example `track item.id`).
- Keep template expressions simple. Move logic into `computed()` signals or methods.
- Never bypass sanitization with `bypassSecurityTrustHtml` or similar APIs on untrusted input.
- Use native interactive elements and label every control (`<label for>` or `aria-label`).

## Forms
- Use typed reactive forms: `new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] })`. Avoid untyped `FormGroup` and `any`.
- Connect errors to fields with `aria-invalid` and `aria-describedby`, and show the message next to the field.

## Styling & Theming
- Use semantic theme tokens (CSS custom properties) instead of hard-coded colors so light, dark, and system themes all work.

## Verification
- Run `ng test`, `ng lint`, and `ng build` (or `tsc --noEmit`) before claiming completion.
