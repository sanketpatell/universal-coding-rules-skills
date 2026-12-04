---
id: lang-android-compose
title: Android Native & Jetpack Compose Guardrails
description: Modern Android (Kotlin, Jetpack Compose, and Views) standards covering lifecycle-aware state, edge-to-edge insets, Material 3 theming, and security.
scope: language
language: android-compose
globs: ["**/*.kt", "**/res/layout/**/*.xml", "**/AndroidManifest.xml", "**/build.gradle.kts"]
alwaysApply: false
---

# Android Native & Jetpack Compose Guardrails

## State, Lifecycle & Architecture
- Follow unidirectional data flow: expose immutable `StateFlow<UiState>` from `ViewModel` and collect with `collectAsStateWithLifecycle()` (or `repeatOnLifecycle` in Views/Fragments)—never collect raw flows in `LaunchedEffect` without lifecycle awareness.
- Hoist state out of reusable Composables; use `remember`, `rememberSaveable`, and `derivedStateOf` to avoid redundant recompositions.
- Never hold references to `Activity`, `Fragment`, or `Context` inside a `ViewModel` (use `Application` context only when strictly required).

## Adaptive UI, Edge-to-Edge & Material 3
- Enable edge-to-edge layouts and handle system bar / IME insets (`WindowInsets.safeDrawing`, `imePadding()`) cleanly across phones, foldables, and tablets (`WindowSizeClass`).
- Use `MaterialTheme.colorScheme` and `MaterialTheme.typography` supporting **light**, **dark**, **system**, and Dynamic Color—never hardcode raw hex colors or `dp` for text sizes (use `sp`).
- Use `LazyColumn`/`LazyRow` (or `RecyclerView` with `DiffUtil` in XML Views) with stable keys for scrollable lists.

## Permissions, Storage & Verification
- Request dangerous runtime permissions just-in-time with clear rationale and graceful denial handling.
- Store sensitive tokens using Android Keystore / encrypted storage—never plain `SharedPreferences` or logs.
- Run `./gradlew testDebugUnitTest` and `./gradlew lintDebug` before claiming completion.
