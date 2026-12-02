# Platforms — how to use Apple's springs on each platform

The shared token file is [`tokens/motion.json`](../tokens/motion.json). Generate per-platform code from it instead of hard-coding numbers in each app. Each package below is self-contained — copy the code or read the token file and wire it into whatever you already use.

## Cheat sheet

| Platform | Use | Apple-match parameters | Gotchas |
|---|---|---|---|
| **Web** | Motion (`motion/react`); CSS `linear()` for fire-and-forget; `@web-kits/springboard` for the literal Apple spring values | `visualDuration 0.5, bounce 0` (smooth); `0.4 / 0.15` (snappy); `0.5 / 0.3` (bouncy); or physics k158 / c25/21/18 | Motion's defaults are bouncy (ζ 0.5) — always override. `linear()` cannot retarget/keep velocity; CSS transitions restart from zero speed on interrupt. Animate `transform` + `opacity` only. Motion's x/y/scale shorthands run on the main thread — measure on a mid-range phone. 120 Hz: frame budget is 8 ms, not 16.7 ms. Respect `prefers-reduced-motion`. |
| **Android (Compose)** | `spring(dampingRatio, stiffness)`; M3 `MotionScheme` if you want Google's tokens | `dampingRatio 1.0 / 0.85 / 0.7, stiffness 160f` (raw float — below `StiffnessLow` 200) | Compose default (1500, ζ 1) settles in 0.24 s — too fast. Springs ignore `durationMillis`. Colour/opacity: always ζ 1.0. |
| **Android (Views)** | `SpringAnimation` + `SpringForce` | `dampingRatio 0.85–1.0, stiffness 200f` | Default damping ratio is 0.5 (bouncy) — the opposite of Apple. Legacy only; Compose is recommended. |
| **Windows (WinUI)** | Composition `Spring* NaturalMotionAnimation` via `Compositor` + `StartAnimation` | `DampingRatio 1.0 / 0.85 / 0.7; Period 500 ms` (400 ms snappier, 150 ms interactive) | No declarative API, no presets; XAML animation is keyframe-based. Period ≠ duration. WPF/Electron/Tauri: use the web route. |
| **Flutter** | `SpringSimulation` + `SpringDescription.withDurationAndBounce` | `duration 500 ms, bounce 0 / 0.15 / 0.3` | **Must use `AnimationController.unbounded`** — a bounded controller clamps to [0,1] and silently eats overshoot. Implicit widgets restart on retarget (no velocity preservation) — use explicit controllers for interruptible motion. |
| **React Native** | Reanimated `withSpring` (duration-based) | `duration 500, dampingRatio 1` / `400, 0.85` / `500, 0.7`; pass release `velocity` | Physics defaults (mass 4, k 900, c 120) are not Apple; v3 vs v4 defaults differ. Actual settle ≈ 1.5× perceptual duration. `reduceMotion` follows the system setting by default — keep it. |

## Web — detail

- **Motion (formerly Framer Motion) — recommended.** Its `visualDuration` + `bounce` API is the same perceptual model as SwiftUI `duration` + `bounce`. Per-property springs, layout/shared-element animation, gesture velocity carried through retargets. **Its defaults are NOT Apple** (default spring k100/c10, ζ 0.5, 16.3% overshoot, 1.275 s settle). Never ship the default.
- **React Spring.** Its default (tension 170 / friction 26, ζ 0.997, 0.705 s) is numerically the closest out-of-the-box match to SwiftUI `.smooth` — closer than Motion's default. But no duration/bounce API, weaker layout/gesture story. Set `tension: 158, friction: 25` (≈ smooth) / `21` (snappy) / `18` (bouncy).
- **GSAP.** No native spring. Use `CustomEase` for a spring *look*, `InertiaPlugin` for throw/momentum after drag. Best for choreographed, timeline-driven motion — **not** the tool for Apple-style interruptible springs.
- **CSS `linear()` spring (no library).** Sample the spring ODE at ~25 points and emit `linear(0, 0.046, … 1)` + a fixed duration. Baseline since 2023-12-11 (Chrome 113, Edge 113, Firefox 112, Safari 17.2). Runs on the compositor, zero JS during motion. Good for fire-and-forget entrances; **cannot retarget or keep velocity**. A native CSS `spring()` function does not exist.
- **`@web-kits/springboard`.** The only library that is literally Apple's measured springs, ported to the web (Salaja, Nov 2026). Web-only, narrow scope (springs + app-open/genie). Use it for the spring *values*; use Motion for the *machinery*.

## Android — detail

Jetpack Compose `spring(dampingRatio, stiffness)` is the closest native mapping in this library — it speaks Apple's language directly. Constants (`androidx.compose.animation.core.Spring`): damping ratios HighBouncy 0.2 / MediumBouncy 0.5 / LowBouncy 0.75 / NoBouncy 1.0; stiffness VeryLow 50 / Low 200 / MediumLow 400 / Medium 1500 (the `spring()` default) / High 10000.

Apple's springs are k ≈ 158, ζ 1.0 / 0.85 / 0.7 — below `StiffnessLow` (200). Use raw floats:

```kotlin
spring(dampingRatio = 1.0f,  stiffness = 160f)  // Apple .smooth
spring(dampingRatio = 0.85f, stiffness = 160f)  // Apple .snappy
spring(dampingRatio = 0.7f,  stiffness = 160f)  // Apple .bouncy
spring(dampingRatio = 0.85f, stiffness = 400f)  // snappier, still Apple-like
```

## Windows — detail

Composition `Spring* NaturalMotionAnimation` exists (`CreateSpringScalarAnimation()` / `CreateSpringVector2/Vector3Animation()`), with `DampingRatio`, `Period` ("the time for the spring to complete a single oscillation" — i.e. Apple's *response*), `InitialVelocity`, `FinalValue`. See [`packages/windows`](../packages/windows) for the helper.

Windows is the weakest port: no declarative `withAnimation` equivalent, no Apple-like presets ship with WinUI, and XAML-level animation is mostly keyframe/easing (Fluent).

## Cross-platform — detail

| Framework | Spring API | Apple mapping |
|---|---|---|
| **Flutter** | `SpringSimulation(SpringDescription(mass, stiffness, damping), start, end, velocity)`; also `withDampingRatio` and — most Apple-like — `withDurationAndBounce(duration: 500 ms, bounce: 0.0)` | `duration 500 ms, bounce 0 / 0.15 / 0.3`. Physics form: `SpringDescription(mass: 1, stiffness: 158, damping: 25 / 21 / 18)`. |
| **React Native — Reanimated** | Two configs (mutually exclusive; duration-based wins if both given): physics `stiffness` (default 900), `damping` (120), `mass` (4) → ζ = 1; duration-based `duration` (default 550 ms), `dampingRatio` (default 1). | **Use duration-based:** `withSpring(v, { duration: 500, dampingRatio: 1 })` (smooth), `{ duration: 400, dampingRatio: 0.85 }` (snappy), `{ duration: 500, dampingRatio: 0.7 }` (bouncy). |

Flutter implicit widgets restart on retarget (no velocity preservation); Compose/SwiftUI/Reanimated preserve velocity. Prefer explicit `AnimationController` + `SpringSimulation` in Flutter over implicit widgets for anything interruptible.

## Universal gotchas (all platforms)

1. **Velocity handoff is the difference between "fluid" and "fine."** See `docs/principles.md`.
2. **Bounce is earned by momentum, not by component type.**
3. **Never let colour or opacity overshoot** — ζ 1.0 for every non-spatial property.
4. **Respond on pointer-down; track 1:1; never lock out input; animate from the presentation value.**
5. **Frame rate / compositing:** animate `transform` + `opacity` only; 60 Hz = 16.7 ms/frame, 120 Hz ProMotion = 8 ms.
6. **Reduced motion is not optional.**
