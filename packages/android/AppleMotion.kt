package com.applemotion

import androidx.compose.animation.core.AnimationSpec
import androidx.compose.animation.core.spring
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.geometry.Offset

/**
 * Apple's motion system for Jetpack Compose (iOS 27 / macOS 27 values).
 *
 * Compose's `spring(dampingRatio, stiffness)` speaks Apple's language
 * directly (damping ratio + stiffness). Apple's three springs are
 * stiffness ~158, damping ratio 1.0 / 0.85 / 0.7 — i.e. BELOW Compose's
 * `StiffnessLow` (200). Use the raw floats below, not the named constants.
 *
 * WARNING — do NOT ship Compose's default:
 * `spring()` defaults to dampingRatio 1.0, stiffness 1500. It settles in
 * 0.24 s — three times faster than Apple — and feels abrupt, not smooth.
 * Likewise Material 3 Expressive's default spatial spring (damping ratio
 * 0.8, stiffness 380, settle 0.435 s) is closer in character but still
 * faster than Apple.
 *
 * Springs ignore `durationMillis` — use `tween()` if you need a
 * deterministic duration. Colour/opacity: always damping ratio 1.0
 * (overshooting a fade reads as flicker).
 */
object AppleMotion {

    /** Apple's stiffness (k), mass = 1. Below Compose's StiffnessLow (200). */
    const val STIFFNESS: Float = 160f

    /** Damping ratios (zeta) for the three springs. */
    const val DAMPING_RATIO_SMOOTH: Float = 1.0f
    const val DAMPING_RATIO_SNAPPY: Float = 0.85f
    const val DAMPING_RATIO_BOUNCY: Float = 0.7f

    // -- Generic (any animatable type: Float, Dp, Offset, Color*, ...) --
    // *For Color/alpha use smooth() only (damping ratio 1.0).

    /** Apple .smooth — the default. Most UI movement. Settle ~0.735 s. */
    fun <T> smooth(): AnimationSpec<T> =
        spring(dampingRatio = DAMPING_RATIO_SMOOTH, stiffness = STIFFNESS)

    /** Apple .snappy — toggles, menus, quick feedback. Settle ~0.70 s. */
    fun <T> snappy(): AnimationSpec<T> =
        spring(dampingRatio = DAMPING_RATIO_SNAPPY, stiffness = STIFFNESS)

    /** Apple .bouncy — playful / celebration only. Settle ~0.82 s. */
    fun <T> bouncy(): AnimationSpec<T> =
        spring(dampingRatio = DAMPING_RATIO_BOUNCY, stiffness = STIFFNESS)

    /** Apple interactive — gesture-following. Short response, tracks 1:1. */
    fun <T> interactive(): AnimationSpec<T> =
        spring(dampingRatio = DAMPING_RATIO_SNAPPY, stiffness = 400f)

    // -- Convenience typed helpers --

    fun smoothFloat(): AnimationSpec<Float> = smooth()
    fun snappyFloat(): AnimationSpec<Float> = snappy()
    fun bouncyFloat(): AnimationSpec<Float> = bouncy()

    fun smoothDp(): AnimationSpec<Dp> = smooth()
    fun snappyDp(): AnimationSpec<Dp> = snappy()
    fun bouncyDp(): AnimationSpec<Dp> = bouncy()

    fun smoothOffset(): AnimationSpec<Offset> = smooth()
    fun snappyOffset(): AnimationSpec<Offset> = snappy()
    fun bouncyOffset(): AnimationSpec<Offset> = bouncy()

    /**
     * Build a spring from Apple's perceptual pair (duration + bounce),
     * the same pair SwiftUI uses. bounce 0 = critically damped.
     * Conversion: response = duration; zeta = 1 - bounce;
     * stiffness = (2*PI/response)^2.
     */
    fun <T> fromDurationBounce(durationSeconds: Float, bounce: Float): AnimationSpec<T> {
        val zeta = if (bounce >= 0f) 1f - bounce else 1f / (1f + bounce)
        val stiffness = ((2f * Math.PI) / durationSeconds).let { it * it }.toFloat()
        return spring(dampingRatio = zeta, stiffness = stiffness)
    }
}
