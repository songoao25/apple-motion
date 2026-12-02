# React Native package

Apple's motion system for React Native — via Reanimated `withSpring`.

## Usage

```tsx
import { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { AppleSpring, appleSpringTo } from './appleMotion';

// Apple .smooth — the default. Most UI movement.
const offset = useSharedValue(0);
appleSpringTo(offset, 300, 'smooth');

// Apple .snappy — toggles, menus, quick feedback.
appleSpringTo(offset, 1, 'snappy');

// Apple .bouncy — celebration only.
appleSpringTo(offset, 1, 'bouncy');

// Gesture release: pass the release velocity.
appleSpringTo(offset, target, 'smooth', releaseVelocity);

// Or use the config directly with withSpring:
offset.value = withSpring(300, AppleSpring.smooth);
```

## The parameters (duration-based config)

| Spring | Duration | Damping ratio | Settle |
|---|---|---|---|
| smooth | 500 ms | 1 | ~0.75 s |
| snappy | 400 ms | 0.85 | ~0.70 s |
| bouncy | 500 ms | 0.7 | ~0.82 s |
| interactive | 150 ms | 0.85 | tracks 1:1 |

**Always use the duration-based config** (`{ duration, dampingRatio }`). It is the same perceptual model as SwiftUI's duration + bounce.

## What NOT to do

- **Do not use Reanimated's physics defaults** (mass 4 / stiffness 900 / damping 120). They are critically damped but much stiffer/faster-feeling than Apple, and on a scale that is not comparable to SwiftUI's stiffness.
- **Version trap:** Reanimated v3 defaults were mass 1 / stiffness 100 / damping 10 — check which major version you are on before copying any default.
- Note that the actual settle is ~1.5× the perceptual duration (per Reanimated's docs), so a 500 ms perceptual spring settles in ~750 ms — which is in fact Apple's settle time, not a mismatch.
- `reduceMotion` follows the system setting by default. Keep it.
