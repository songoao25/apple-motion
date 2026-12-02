# Sources

Every number in this library comes from one of these sources. Apple has never published its motion system as one document; the numbers live in API docs, WWDC talks, and (since Nov 2026) one reverse-engineering project.

## Apple (primary)

- **Human Interface Guidelines — Motion** (principles, no numbers) — https://developer.apple.com/design/human-interface-guidelines/motion
- **WWDC 2018, session 803 — Designing Fluid Interfaces** — https://developer.apple.com/videos/play/wwdc2018/803/
- **WWDC 2023, session 10158 — Animate with springs** — https://developer.apple.com/videos/play/wwdc2023/10158/
- **WWDC 2023, session 10156 — Explore SwiftUI animation** — https://developer.apple.com/videos/play/wwdc2023/10156/
- **WWDC 2014, session 221 — Creating Custom iOS User Interfaces** (spring animations became the default timing in iOS 7) — https://nonstrict.eu/wwdcindex/wwdc2014/221/

## Reverse-engineering (measured values)

- **Raphael Salaja, "The Apple Doesn't Fall Far From the Tree", 4 Nov 2026** — the most complete reverse-engineering found. Ghidra on SpringBoard/SpringBoardHome/UIKitCore (iOS 27.0 Simulator); 120 Hz recordings; SwiftUI `Spring` sampled on macOS 27.0.1; 58 tests vs recordings. Also the `@web-kits/springboard` web port. — https://www.raphaelsalaja.com/work/apple
- **DebugAgent — iOS tab-bar reverse-engineering (2026)** — https://debugagent.com/can-you-tell-the-difference-between-these-ios-tab-bars
- **Janum Trivedi — Wave** (spring engine for iOS/iPadOS/macOS) — https://github.com/jtrivedi/Wave
- **Jenox — UIKit Playground** (physics + UIKit API traps) — https://github.com/jenox/UIKit-Playground/tree/master/01-Demystifying-UIKit-Spring-Animations/
- **Philz — Verlet integration / fluid springs in Swift** — https://philz.blog/verlet-integration-for-fluid-spring-animations-in-swift/

## Cross-library references (conversions and behaviour)

- **Emil Kowalski — `apple-design` skill** (the WWDC model translated to the web: velocity, projection, rubber-banding) — https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md
- **Ainur — "Springs, not curves"** (clearest cross-platform explainer with exact constants) — https://design.ainurhq.com/journal/springs-not-curves
- **vawe.dev — springs table** (25 presets from react-spring, Motion, SwiftUI, Compose, Material 3, all converted to stiffness/damping; verified live 2026-12-02) — https://vawe.dev/springs
- **Preet Suthar — "What a spring actually is"** — https://preetsuthar.me/writing/what-a-spring-actually-is
- **Adam Forrester — "Motion Implementation: Mobile"** (cross-framework spring calibration + threading/120 Hz/reduce-motion) — https://github.com/adamforrester/knowledge-base/blob/HEAD/20-motion-implementation-mobile.md
- **apple-ui-craft-public** (system-level motion doctrine: 3-spring palette, choreography, accessibility gating) — https://github.com/themizeguy/apple-ui-craft-public/blob/HEAD/references/animation/07-motion-choreography.md
- **CSS animation — motion tokens across web and native** — https://www.css-animation.com/core-css-animation-fundamentals/motion-design-systems-and-tokens/sharing-motion-tokens-across-web-and-native/

## Platform APIs

- **Jetpack Compose — SpringForce / spring()** — https://developer.android.com/reference/androidx/dynamicanimation/animation/SpringForce
- **Android Views — SpringAnimation** — https://developer.android.com/develop/ui/views/animations/spring-animation
- **WinUI — Composition natural animations** — https://learn.microsoft.com/en-us/windows/uwp/composition/natural-animations
- **WinUI — SpringVector2NaturalMotionAnimation** — https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.ui.composition.springvector2naturalmotionanimation
- **Flutter — SpringDescription** — https://api.flutter.dev/flutter/physics/SpringDescription-class.html
- **React Native Reanimated — withSpring** — https://docs.swmansion.com/react-native-reanimated/docs/animations/withSpring/
- **React Spring — config docs** — https://github.com/pmndrs/react-spring/blob/HEAD/docs/app/routes/docs.advanced.config.mdx
- **CSS `linear()` spring** — https://github.com/googlechrome/modern-web-guidance/blob/HEAD/skills/modern-web-guidance/guides/ui-behaviors/physics-based-easing.md

## Duration / distance rules (not Apple-published)

- **ShotCanvas — animation duration** — https://www.shotcanvas.app/blog/animation-duration
- **Design OS — motion design canon** — https://github.com/cgallic/design-os/blob/HEAD/design_os/canon/motion-design.md
