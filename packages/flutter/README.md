# Flutter package

Apple's motion system for Flutter — the cleanest cross-platform mapping in this library.

## Why Flutter maps so well

`SpringDescription.withDurationAndBounce` mirrors SwiftUI's `duration` + `bounce` constructor exactly — same parameter names, same defaults (500 ms / 0). No conversion needed.

```dart
import 'package:apple_motion/apple_motion.dart';

// Apple .smooth — the default. Most UI movement.
final controller = AppleMotion.controller(vsync: this);
AppleMotion.animateTo(controller, AppleMotion.smooth, 300);

// Apple .snappy — toggles, menus, quick feedback.
AppleMotion.animateTo(controller, AppleMotion.snappy, 1.0);

// Apple .bouncy — celebration only.
AppleMotion.animateTo(controller, AppleMotion.bouncy, 1.0);

// Gesture release: pass the release velocity so the spring keeps moving.
AppleMotion.animateTo(controller, AppleMotion.smooth, target, velocity: releaseVelocity);
```

## The parameters

| Spring | Duration | Bounce | Damping ratio (ζ) | Stiffness | Damping | Settle |
|---|---|---|---|---|---|---|
| smooth | 500 ms | 0 | 1.0 | 158 | 25 | ~0.735 s |
| snappy | 500 ms | 0.15 | 0.85 | 158 | 21 | ~0.70 s |
| bouncy | 500 ms | 0.30 | 0.7 | 158 | 18 | ~0.82 s |

Physics form is also available (`AppleMotion.smoothPhysics` etc.) — identical springs as `SpringDescription(mass: 1, stiffness: 158, damping: 25/21/18)`.

## Two rules — read before using

1. **Always use `AnimationController.unbounded`.** A bounded controller clamps to [0, 1] and silently eats overshoot — your bouncy spring will look like a smooth one and you will not know why. `AppleMotion.controller()` returns an unbounded controller.
2. **Prefer explicit controllers + `SpringSimulation` over implicit widgets** (`AnimatedContainer`, `AnimatedOpacity`, etc.). Implicit widgets restart on retarget and do **not** preserve velocity; explicit controllers do. For anything interruptible (drag, scrub, retarget), use `AppleMotion.animateTo()`.
