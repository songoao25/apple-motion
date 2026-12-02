// apple-motion — React Native (Reanimated) presets.
//
// Use the DURATION-BASED config: { duration, dampingRatio }. It is the
// same perceptual model as SwiftUI's duration + bounce, and it is the only
// config in this file.
//
// WARNING — do NOT use Reanimated's physics defaults. They are
// mass 4 / stiffness 900 / damping 120 (critically damped but much
// stiffer/faster-feeling than Apple, and on a scale that is not
// comparable to SwiftUI's k). Also note the version trap: Reanimated v3
// defaults were mass 1 / stiffness 100 / damping 10 — check which major
// version you are on before copying any default.
//
// Note: Reanimated's docs say the actual settle is ~1.5x the perceptual
// duration, so a 500 ms perceptual spring settles in ~750 ms — which is
// in fact Apple's settle time, not a mismatch.
//
// `reduceMotion` follows the system setting by default. Keep it.

import { withSpring } from 'react-native-reanimated';
import type { SharedValue, WithSpringConfig } from 'react-native-reanimated';

export type ApplePreset = 'smooth' | 'snappy' | 'bouncy' | 'interactive';

/** Apple's three springs (+ interactive), duration-based. */
export const AppleSpring: Record<ApplePreset, WithSpringConfig> = {
  // Apple .smooth — the default. Most UI movement. Settle ~0.75 s.
  smooth: { duration: 500, dampingRatio: 1 },
  // Apple .snappy — toggles, menus, quick feedback. Settle ~0.70 s.
  snappy: { duration: 400, dampingRatio: 0.85 },
  // Apple .bouncy — playful / celebration only. Settle ~0.82 s.
  bouncy: { duration: 500, dampingRatio: 0.7 },
  // Apple interactive — gesture-following. Short duration, tracks 1:1.
  interactive: { duration: 150, dampingRatio: 0.85 },
};

/**
 * Animate a shared value to `toValue` with an Apple spring.
 * Pass the gesture release `velocity` so the spring keeps moving instead
 * of restarting from zero speed.
 */
export function appleSpringTo(
  sharedValue: SharedValue<number>,
  toValue: number,
  preset: ApplePreset = 'smooth',
  velocity?: number,
): void {
  sharedValue.value = withSpring(toValue, {
    ...AppleSpring[preset],
    ...(velocity !== undefined ? { velocity } : {}),
  });
}

/**
 * Build a spring config from Apple's perceptual pair (duration + bounce).
 * bounce 0 = critically damped. Conversion: dampingRatio = 1 - bounce.
 */
export function appleSpringFromDurationBounce(
  durationMs: number,
  bounce: number,
): WithSpringConfig {
  return { duration: durationMs, dampingRatio: 1 - bounce };
}
