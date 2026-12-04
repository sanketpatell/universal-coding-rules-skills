---
id: lang-dart-flutter
title: Dart & Flutter Guardrails
description: Idiomatic Dart 3 and Flutter standards covering sound null safety, const widgets, responsive layouts, and theme tokens.
scope: language
language: dart-flutter
globs: ["**/*.dart"]
alwaysApply: false
---

# Dart & Flutter Guardrails

## Dart 3 & Null Safety
- Rely on sound null safety; avoid the bang operator (`!`) in production code—narrow with local variables or pattern matching.
- Use `final` for non-reassigned locals and `sealed class` + exhaustive `switch` expressions for state/error modeling.
- Always `dispose()` controllers, focus nodes, and stream subscriptions in `State.dispose()`.

## Flutter UI, Responsiveness & Theming
- Use `const` constructors wherever possible to minimize unnecessary widget rebuilds.
- Build adaptive layouts with `LayoutBuilder`, `MediaQuery`, `Flexible`/`Expanded`, and `SafeArea` so screens work cleanly on phones, tablets, and desktop/web.
- Consume `Theme.of(context).colorScheme` and `Theme.of(context).textTheme` supporting `ThemeMode.system`, `ThemeMode.light`, and `ThemeMode.dark`—never hardcode raw `Colors.black`/`Colors.white` or fixed pixel font sizes that ignore `textScaler`.

## Verification
- Run `flutter analyze` and `flutter test` before claiming completion.
