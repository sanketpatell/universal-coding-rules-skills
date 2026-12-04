---
id: lang-react-native
title: React Native & Expo Guardrails
description: Idiomatic React Native and Expo standards covering safe areas, keyboard avoidance, list virtualization, theming, and native security.
scope: language
language: react-native
globs: ["**/*.tsx", "**/*.jsx", "**/app.json", "**/app.config.*"]
alwaysApply: false
---

# React Native & Expo Guardrails

## Layout, Safe Areas & Input
- Always respect device safe areas (`SafeAreaView` / `useSafeAreaInsets`) across notched iOS and edge-to-edge Android devices.
- Wrap form screens in `KeyboardAvoidingView` (or `KeyboardAwareScrollView`) with proper platform behavior so inputs and submit buttons are never hidden by the software keyboard.
- Use `FlatList`, `SectionList`, or `FlashList` for dynamic or long lists—never render large arrays with `.map()` inside a `ScrollView`.

## Theme, Typography & Accessibility
- Support **light**, **dark**, and **system** themes via `useColorScheme()` and semantic theme tokens—never hardcode raw `#000`/`#fff` colors.
- Respect OS font scaling (`allowFontScaling` enabled by default); avoid fixed heights that clip scaled text.
- Provide `accessibilityLabel`, `accessibilityRole`, and minimum `44×44` hit targets (`hitSlop` when needed).

## Native Security & Performance
- Store auth tokens and secrets in Keychain/Keystore (`expo-secure-store` / `react-native-keychain`)—never in `AsyncStorage`.
- Avoid inline anonymous objects/functions in high-frequency list `renderItem` props; memoize heavy rows.

## Verification
- Run `tsc --noEmit`, unit tests (`jest`), and verify on both iOS and Android layouts before claiming completion.
