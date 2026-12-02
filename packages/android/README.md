# Android package

Apple's motion system for Android — Jetpack Compose first, Views second.

## Jetpack Compose (recommended)

`AppleMotion.kt` gives you Apple's three springs as `AnimationSpec`s. Compose's `spring(dampingRatio, stiffness)` speaks Apple's language directly, so the mapping is exact.

```kotlin
import com.applemotion.AppleMotion
import androidx.compose.animation.core.animateFloatAsState

// Apple .smooth — the default. Most UI movement.
val offset by animateFloatAsState(
    targetValue = if (open) 300f else 0f,
    animationSpec = AppleMotion.smoothFloat()
)

// Apple .snappy — toggles, menus, quick feedback.
val scale by animateFloatAsState(
    targetValue = if (pressed) 0.96f else 1f,
    animationSpec = AppleMotion.snappyFloat()
)

// Apple .bouncy — celebration only.
val bounce by animateFloatAsState(
    targetValue = if (celebrating) 1f else 0f,
    animationSpec = AppleMotion.bouncyFloat()
)
```

Generic versions (`AppleMotion.smooth<T>()`, `.snappy<T>()`, `.bouncy<T>()`) work for any animatable type — `Dp`, `Offset`, `Color` — but **for colour/opacity always use `smooth()`** (damping ratio 1.0). Overshooting a fade reads as flicker.

## The parameters

| Spring | Damping ratio (ζ) | Stiffness | Settle |
|---|---|---|---|
| smooth | 1.0 | 160f | ~0.735 s |
| snappy | 0.85 | 160f | ~0.70 s |
| bouncy | 0.7 | 160f | ~0.82 s |

Apple's stiffness (~158) is **below** Compose's `StiffnessLow` (200), so use the raw float `160f` — not the named constants.

## What NOT to do

- **Do not ship Compose's default** `spring()` (damping ratio 1.0, stiffness 1500). It settles in 0.24 s — three times faster than Apple — and feels abrupt, not smooth.
- Springs ignore `durationMillis`. If you need a deterministic duration, use `tween()`.

## Views — `SpringAnimation` + `SpringForce` (legacy only)

Compose is Google's recommended toolkit. Use Views springs only for legacy Views code. The same Apple values apply, but the **defaults are worse**: default stiffness 1500, default damping ratio **0.5** (MediumBouncy — the opposite of Apple). Set them explicitly:

```kotlin
val anim = SpringAnimation(view, DynamicAnimation.TRANSLATION_Y)
anim.spring = SpringForce(0f).apply {
    dampingRatio = 0.85f   // Apple snappy; use 1.0f for smooth
    stiffness = SpringForce.STIFFNESS_LOW // 200f, nearest named constant to Apple's 158
}
```

## Material 3 Expressive

M3 Expressive's default spatial spring (ζ 0.8, k 380, settle 0.435 s) is closer in character than the Compose default but still faster than Apple. If you adopt M3 Expressive, use its `MotionScheme` tokens (`MotionScheme.expressive()` / `.standard()`) rather than hand-rolling, and accept that you will feel more "Google" than "Apple" unless you slow the spatial springs toward k ≈ 160–380.
