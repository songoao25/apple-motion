using System;
using System.Numerics;
using Microsoft.UI.Composition;

namespace AppleMotion
{
    /// <summary>
    /// Apple's motion system for WinUI / Windows App SDK (iOS 27 / macOS 27 values).
    ///
    /// Windows.UI.Composition / Microsoft.UI.Composition has a real spring:
    /// Spring* NaturalMotionAnimation, with DampingRatio + Period.
    /// Period is "the time for the spring to complete a single oscillation"
    /// — i.e. Apple's *response*. DampingRatio is Apple's damping ratio (zeta).
    ///
    /// UNVERIFIED: the Period = response mapping is derived from the
    /// definitions of the two quantities, not stated by Apple or Microsoft.
    /// Verify on device; a 500 ms Period may feel slower than expected in
    /// WinUI's compositor.
    ///
    /// Windows is the weakest port in this library: there is no declarative
    /// withAnimation-style API and no Apple-like presets ship with WinUI.
    /// You create the animation off the Compositor, set properties, and call
    /// StartAnimation on a Visual. For WPF / Electron / Tauri on Windows,
    /// use the web package (Motion / CSS linear()) instead.
    /// </summary>
    public static class AppleMotion
    {
        /// <summary>Apple .smooth — the default. Most UI movement.</summary>
        public static SpringVector3NaturalMotionAnimation SmoothVector3(Compositor compositor)
            => CreateVector3(compositor, dampingRatio: 1.0f, periodMs: 500);

        /// <summary>Apple .snappy — toggles, menus, quick feedback.</summary>
        public static SpringVector3NaturalMotionAnimation SnappyVector3(Compositor compositor)
            => CreateVector3(compositor, dampingRatio: 0.85f, periodMs: 500);

        /// <summary>Apple .bouncy — playful / celebration only.</summary>
        public static SpringVector3NaturalMotionAnimation BouncyVector3(Compositor compositor)
            => CreateVector3(compositor, dampingRatio: 0.7f, periodMs: 500);

        /// <summary>Apple interactive — gesture-following. Short period, tracks 1:1.</summary>
        public static SpringVector3NaturalMotionAnimation InteractiveVector3(Compositor compositor)
            => CreateVector3(compositor, dampingRatio: 0.85f, periodMs: 150);

        /// <summary>Apple .smooth, scalar (opacity, rotation angle, single value).</summary>
        public static SpringScalarNaturalMotionAnimation SmoothScalar(Compositor compositor)
            => CreateScalar(compositor, dampingRatio: 1.0f, periodMs: 500);

        /// <summary>Apple .snappy, scalar.</summary>
        public static SpringScalarNaturalMotionAnimation SnappyScalar(Compositor compositor)
            => CreateScalar(compositor, dampingRatio: 0.85f, periodMs: 500);

        /// <summary>Apple .bouncy, scalar.</summary>
        public static SpringScalarNaturalMotionAnimation BouncyScalar(Compositor compositor)
            => CreateScalar(compositor, dampingRatio: 0.7f, periodMs: 500);

        /// <summary>
        /// Build a spring from Apple's perceptual pair (duration + bounce),
        /// the same pair SwiftUI uses. bounce 0 = critically damped.
        /// Conversion: response = duration; zeta = 1 - bounce.
        /// </summary>
        public static SpringVector3NaturalMotionAnimation FromDurationBounceVector3(
            Compositor compositor, double durationSeconds, float bounce)
        {
            var zeta = bounce >= 0 ? 1f - bounce : 1f / (1f + bounce);
            return CreateVector3(compositor, zeta, (int)(durationSeconds * 1000));
        }

        public static SpringVector3NaturalMotionAnimation CreateVector3(
            Compositor compositor, float dampingRatio, int periodMs)
        {
            var spring = compositor.CreateSpringVector3Animation();
            spring.DampingRatio = dampingRatio;
            // NOTE: Period is NOT a duration. A 500 ms-period spring settles
            // in ~700 ms+, like Apple's. Do not shorten Period to "make it
            // faster" without also checking overshoot — Period and
            // DampingRatio interact.
            spring.Period = TimeSpan.FromMilliseconds(periodMs);
            return spring;
        }

        public static SpringScalarNaturalMotionAnimation CreateScalar(
            Compositor compositor, float dampingRatio, int periodMs)
        {
            var spring = compositor.CreateSpringScalarAnimation();
            spring.DampingRatio = dampingRatio;
            spring.Period = TimeSpan.FromMilliseconds(periodMs);
            return spring;
        }

        // -- Convenience: animate a Visual's property in one call. --

        /// <summary>Spring a Visual's Scale to a value with Apple's smooth spring.</summary>
        public static void AnimateScale(Visual visual, Vector3 finalScale)
        {
            var compositor = visual.Compositor;
            var spring = SmoothVector3(compositor);
            spring.FinalValue = finalScale;
            visual.StartAnimation("Scale", spring);
        }

        /// <summary>Spring a Visual's Offset to a value with Apple's smooth spring.</summary>
        public static void AnimateOffset(Visual visual, Vector3 finalOffset)
        {
            var compositor = visual.Compositor;
            var spring = SmoothVector3(compositor);
            spring.FinalValue = finalOffset;
            visual.StartAnimation("Offset", spring);
        }

        /// <summary>Spring a Visual's Opacity to a value. Always critically damped (zeta 1.0) — never let opacity overshoot.</summary>
        public static void AnimateOpacity(Visual visual, float finalOpacity)
        {
            var compositor = visual.Compositor;
            var spring = SmoothScalar(compositor);
            spring.FinalValue = finalOpacity;
            visual.StartAnimation("Opacity", spring);
        }
    }
}
