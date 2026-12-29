# apple-motion

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/songoao25/apple-motion)](https://github.com/songoao25/apple-motion/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/songoao25/apple-motion)](https://github.com/songoao25/apple-motion/forks)
[![Last commit](https://img.shields.io/github/last-commit/songoao25/apple-motion)](https://github.com/songoao25/apple-motion/commits)
[![Issues](https://img.shields.io/github/issues/songoao25/apple-motion)](https://github.com/songoao25/apple-motion/issues)

**English** | [简体中文](README.zh-CN.md)

Apple's motion system, ported 1:1 — as a reusable open-source library.

This is **not** a design system and **not** a UI kit. It is a single thing: **Apple's animation system** (iOS 27 / macOS 27), systematised into one shared token file plus ready-to-use code for every platform, so that a web page, an Android app, a Windows app, a Flutter app and a React Native app can all move the same way an iPhone does.

## The core idea

Apple's system is **springs, not curves**. Since iOS 7 nearly all system animation is spring-based, and since iOS 17 the default is a smooth spring parameterised perceptually as **duration + bounce**. There are only **three springs** in the whole system — one personality, three springs. Everything else (easing curves, duration bands, velocity handoff, reduced motion) follows from that.

| Spring | Duration | Bounce | Damping ratio (ζ) | Stiffness (k) | Damping (c) | Settle | Overshoot | Use for |
|---|---|---|---|---|---|---|---|---|
| **smooth** | 0.5 s | 0 | 1.0 | 157.9 | 25.13 | 0.735 s | 0% | The default. Most UI movement. |
| **snappy** | 0.5 s | 0.15 | 0.85 | 157.91 | 21.36 | 0.70 s | 0.6% | Toggles, menus, quick feedback. |
| **bouncy** | 0.5 s | 0.30 | 0.7 | 157.91 | 17.59 | 0.82 s | 4.6% | Playful / celebration only. |

Mass = 1 for all springs. These are the SwiftUI presets, measured from Apple's public APIs and reverse-engineered from iOS 27. The full parameter set, conversion formulas and per-surface values live in [`tokens/motion.json`](tokens/motion.json) and [`docs/parameters.md`](docs/parameters.md).

## How to use it

Pick your platform. Each package is self-contained: copy the code, or read the token file and wire it into whatever you already use.

| Platform | Package | Use this |
|---|---|---|
| **Web** | [`packages/web`](packages/web) | Motion (Framer Motion) presets, a dependency-free JS spring, and a CSS `linear()` sampler |
| **Android** | [`packages/android`](packages/android) | Jetpack Compose `spring(dampingRatio, stiffness)` helpers (+ Views `SpringForce` notes) |
| **Windows** | [`packages/windows`](packages/windows) | WinUI Composition `Spring* NaturalMotionAnimation` helpers |
| **Flutter** | [`packages/flutter`](packages/flutter) | `SpringDescription.withDurationAndBounce` helpers |
| **React Native** | [`packages/react-native`](packages/react-native) | Reanimated `withSpring` (duration-based) helpers |

**The one rule that matters most:** every platform's defaults are *not* Apple's. Motion's default spring is far bouncier (ζ 0.5, 16.3% overshoot); Compose's default stiffness (1500) settles three times faster than Apple. **Always pass the Apple parameters explicitly** — each package shows exactly how.

## For Agents — the Skill

The repository is the home base; the **Skill is the Agent interface**.

[`skill/SKILL.md`](skill/SKILL.md) is an operations manual written for any Agent: when to load it, the three springs with full parameters, the four easing curves, per-platform usage (references + key snippets only), and the iron rules (never ship a library's default spring, transform + opacity only, colour/opacity never overshoot, hand off velocity on gesture release, respect reduced motion, mark unverified values). Supporting files: [`skill/parameters.md`](skill/parameters.md) (quick reference) and [`skill/examples.md`](skill/examples.md) (shortest copy-paste snippet per platform).

Any Agent that reads `skill/SKILL.md` can build a project following Apple's motion system without digging through the whole repository.

## The shared token file

[`tokens/motion.json`](tokens/motion.json) is the single source of truth. It holds the three springs, the four Core Animation easing curves (as cubic-bezier values), the duration bands, and the reduced-motion rules. Generate per-platform code from it (Style Dictionary, or a small build script) instead of hard-coding numbers in each app.

## What is in scope — and what is not

- **In scope:** the motion system only — springs, easing curves, durations, velocity handoff, reduced motion — plus the HIG *motion* principles. See [`docs/principles.md`](docs/principles.md).
- **Out of scope:** the rest of HIG (layout, typography, colour, icons, etc.). That is a different, much larger project.

## Basis

Apple has never published its motion system as one document. The numbers here come from three layers, all cited in [`docs/sources.md`](docs/sources.md):

1. **Apple's own publications** — HIG Motion, WWDC 2018/803 (*Designing Fluid Interfaces*), WWDC 2023/10158 (*Animate with springs*).
2. **Reverse-engineering** — Raphael Salaja (Nov 2026), who read SpringBoard/UIKitCore in Ghidra on the iOS 27 Simulator and sampled real animations at 120 Hz.
3. **Conversion tables** — vawe.dev's springs table, which puts every library on the same stiffness/damping scale.

## Honesty note

A few values in the community are widely cited but **were not found in any Apple document**. They are marked `unverified` in `tokens/motion.json` and in the docs — most notably the community "AppleSheet" curve `cubic-bezier(0.32, 0.72, 0, 1)` and the WinUI `Period ≡ response` mapping. Do not treat them as Apple-published values.

## Community contributions

<!-- COMMUNITY-CREDITS:START -->

Thank you to everyone who has helped through code, reports, testing, ideas and thoughtful questions. Useful work can be recognized even when the original PR was not merged; these are not Git commit-author statistics.

No external contribution credits have been verified for this record yet. Useful issues and pull requests are welcome.

[Contribution records & evidence](CONTRIBUTORS.md) · [Contributing guide](CONTRIBUTING.md)

<!-- COMMUNITY-CREDITS:END -->

## License

Licensed under [MITNC-1.0](LICENSE) (MIT + No Claude): MIT-style terms for everyone except Anthropic, PBC and its affiliates.
