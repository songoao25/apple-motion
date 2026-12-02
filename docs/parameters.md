# Parameters — every number, and how to convert between them

Basis: iOS 27 / macOS 27. Mass = 1 for all springs unless stated otherwise.

## The three springs

| Spring | Duration / response | Bounce | Damping ratio (ζ) | Stiffness (k) | Damping (c) | Settle | Overshoot |
|---|---|---|---|---|---|---|---|
| **smooth** | 0.5 s | 0 | 1.0 | 157.9 | 25.13 | 0.735 s | 0% |
| **snappy** | 0.5 s | 0.15 | 0.85 | 157.91 | 21.36 | 0.70 s | 0.6% |
| **bouncy** | 0.5 s | 0.30 | 0.7 | 157.91 | 17.59 | 0.82 s | 4.6% |
| **interactive** | 0.15 s | 0.15 | 0.85 | — | — | — | gesture-following |

These are the SwiftUI presets (iOS 17+). The older `.spring(response:dampingFraction:)` default was response 0.55 s / damping fraction 0.825.

Worked example (Apple docs): `Spring(duration: 0.5, bounce: 0.3)` → mass 1, stiffness 157.9, damping 17.6; settling ≈ 1.04 s.

## Conversion formulas (the Rosetta Stone)

With mass m = 1:

- Damping ratio: `ζ = c / (2 · √(k · m))` — ζ < 1 overshoots, ζ = 1 critically damped (fastest settle, no overshoot), ζ > 1 creeps in.
- Stiffness: `k = (2π / response)²`
- Damping: `c = 4π · ζ / response`
- Apple bounce (≥ 0): `ζ = 1 − bounce`
- Apple bounce (< 0): `ζ = 1 / (1 + bounce)`
- In the new API: `response = duration`.

Sources: Raphael Salaja (conversion read from UIKitCore, matched SwiftUI's `Spring` to ten decimal places on 12 samples); Jenox UIKit Playground.

## The four Core Animation easing curves

Used where Apple does *not* use a spring. These are exactly CSS's keywords.

| CA name | cubic-bezier | CSS |
|---|---|---|
| `default` | (0.25, 0.1, 0.25, 1) | `ease` |
| `easeIn` | (0.42, 0, 1, 1) | `ease-in` |
| `easeOut` | (0, 0, 0.58, 1) | `ease-out` |
| `easeInEaseOut` | (0.42, 0, 0.58, 1) | `ease-in-out` |

`UIView.animate(withDuration:)` with no options uses `easeInEaseOut` for **0.35 s**; so does SwiftUI `.easeInOut`.

## Duration bands (timed curves)

Springs have no fixed duration — settle time emerges from response/damping ratio and is essentially distance-independent. These bands apply to timed curves and to choosing which spring to use:

| Interaction | Duration |
|---|---|
| Press / tap feedback | 100–160 ms |
| Tooltips, popovers | 125–200 ms |
| Dropdowns, menus | 150–250 ms |
| Modals, drawers | 200–500 ms |
| Sheets, full-screen | 300–500 ms |

Rule: UI animations stay under 300 ms except modals, drawers and sheets. Timed transitions over 400 ms feel too slow. (Material Design baselines: entering 225 ms, leaving 195 ms, full-screen up to 375 ms.)

## How duration scales with distance

**Apple publishes no formula.** What is known:

- For **springs**, duration is not an input: settle time is (for a linear spring) essentially independent of distance; what changes with distance is peak velocity, not settle time. That is precisely why Apple moved to springs — one config works for 10 px and 1,000 px.
- For **timed curves**, the rule comes from Material Design / IBM Carbon, not Apple: the larger the change in distance or size, the longer the animation — but sub-linearly (doubling distance ≠ doubling duration), inside a hard band.

## WWDC 2018 shipped values

| Interaction | Damping ratio (ζ) | Response |
|---|---|---|
| Move / reposition (e.g. Picture-in-Picture) | 1.0 | 0.4 s |
| Rotation | 0.8 | 0.4 s |
| Drawer / sheet | 0.8 | 0.3 s |

## Measured system-surface values (Salaja, Nov 2026, iOS 27 Simulator)

| Surface | Duration | Damping ratio (ζ) |
|---|---|---|
| App-open card spring | 0.24 s | 1.0 |
| Home screen shrink (to 0.88) on app open | 0.7 s | 0.88 |
| App-close | 0.336 s | 1.0 |

Caveat: Simulator, not on-device iPhone measurements; covers app-open/genie + SwiftUI presets, not notifications, Control Center, Dynamic Island, keyboard, etc.

## UIKit / Core Animation notes

- `UIView.animate(usingSpringWithDamping:initialSpringVelocity:)` — damping is ζ (0…1); duration is a *target settle time*, not a response: UIKit solves for the stiffness that brings the spring within 0.075% of the end at that duration (e.g. 0.5 s at ζ 0.8 → stiffness 323.59).
- `CASpringAnimation` never overdamps — a nominal ζ of 4.56 behaves as ζ = 1 at the response its mass/stiffness give. The no-argument `UISpringTimingParameters()` spring is this critically-damped spring and is what sheets use.
- `UISpringTimingParameters` / `UIViewPropertyAnimator` (iOS 10+) let you specify mass/stiffness/damping directly.

## Unverified values — do not treat as Apple-published

| Value | Status |
|---|---|
| Sheet curve `cubic-bezier(0.32, 0.72, 0, 1)` (420–500 ms, "AppleSheet") | Widely cited in the community, **not found in any Apple document**. Treat as a community approximation. |
| WinUI `Period ≡ response` mapping | Derived from the definitions of the two quantities, not stated by Apple or Microsoft. Verify on device. |
| Compose stiffness ~160f ↔ Apple k ≈ 158 | Derived. The damping *ratio* (0.85–1.0) is scale-free and is the safe part. |
| SwiftUI preset durations (snappy 0.4 s / bouncy 0.5 s) | Damping ratios agree across sources; durations may be iOS-version-dependent. |
