---
id: lang-mobile-app-hygiene
title: Cross-Platform Mobile App Hygiene
description: Universal mobile engineering guardrails covering secure storage, offline resilience, deep-link validation, accessibility, and battery/lifecycle discipline.
scope: language
language: mobile-app-hygiene
globs: ["**/*.swift", "**/*.kt", "**/*.dart", "**/*.tsx", "**/*.jsx"]
alwaysApply: false
---

# Cross-Platform Mobile App Hygiene

## Security & Sensitive Data
- Store auth tokens, refresh tokens, and PII exclusively in hardware-backed secure storage (iOS Keychain, Android Keystore, `expo-secure-store`, `flutter_secure_storage`)—never in `UserDefaults`, `SharedPreferences`, `AsyncStorage`, or plaintext SQLite.
- Validate all incoming deep links, universal links, and app-link query parameters as untrusted external input before navigating or executing actions.
- Never log tokens, session IDs, or PII to `print`, `Log.d`, or `console.log` in release builds.

## Network, Offline & Lifecycle Resilience
- Assume mobile networks are slow, intermittent, and switch between Wi-Fi and cellular: enforce explicit request timeouts, cancel in-flight requests on screen unmount, and show clear offline/retry states.
- Handle app backgrounding, foregrounding, and OS process death cleanly—persist critical in-progress user input.
- Release camera, location, audio, and sensor listeners immediately when no longer visible to protect battery life.

## Multi-Screen & Accessibility
- Support portrait and landscape, phones and tablets, notch/safe areas, **light/dark/system** themes, and OS font scaling (`Dynamic Type` / Android font scale) without clipped text.
- Verify screen-reader (`VoiceOver` / `TalkBack`) focus order and `>= 44×44pt` / `48×48dp` touch targets on all interactive controls.
