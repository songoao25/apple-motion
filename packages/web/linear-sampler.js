// apple-motion — sample a spring into a CSS linear() easing function.
//
// CSS has no spring() yet. But you can sample a spring's position curve
// at N points and emit `linear(...)`, which runs entirely on the compositor
// with zero JS during the motion. Baseline since Dec 2023 (Chrome 113,
// Edge 113, Firefox 112, Safari 17.2).
//
// LIMITS (read before using):
// - Fire-and-forget only. A mid-flight target change restarts the curve
//   from zero speed (visible hitch) — linear() cannot retarget or keep
//   velocity. For anything interruptible (drag, scrub, retarget), use the
//   JS spring in spring.js or Motion instead.
// - The sampled duration must match the spring's settle time. Use the
//   `settleSeconds` from tokens/motion.json (smooth 0.735 s, snappy 0.70 s,
//   bouncy 0.82 s), or compute it with `settleTime()` below.
//
// Usage:
//   import { springToLinear, APPLE_LINEAR } from "./linear-sampler.js";
//   el.style.transition = `transform ${APPLE_LINEAR.smooth.duration}s linear(${APPLE_LINEAR.smooth.points})`;
//   // or: el.style.transitionTimingFunction = `linear(${springToLinear({ stiffness: 157.9, damping: 25.13 })})`;

import { Spring } from "./spring.js";

// Sample a spring (from 0 to 1, initial velocity 0) into `points` values
// of `linear()`. Points are the normalised position at each step.
export function springToLinear({ stiffness = 157.9, damping = 25.13, mass = 1, duration = 0.735, points = 25 } = {}) {
  const s = new Spring({ stiffness, damping, mass, x: 0, v: 0 });
  s.setTarget(1);
  const dt = duration / points;
  const values = [0];
  for (let i = 1; i <= points; i++) {
    s.step(dt);
    // Clamp tiny float noise so the final value is exactly 1.
    values.push(Math.round(s.x * 1000) / 1000);
  }
  values[values.length - 1] = 1;
  return values.join(", ");
}

// Settle time: the LAST time the spring is outside the 0.1% band around
// the target — i.e. the time after which it stays within 0.1% for good.
// (A first-crossing check would stop early for underdamped springs, which
// cross the target, overshoot, and only then settle: snappy first crosses
// at ~0.40 s but settles at ~0.70 s.)
// Matches the settle times in tokens/motion.json and the vawe.dev table
// (smooth 0.735 s, snappy 0.70 s, bouncy 0.82 s).
// Simulates at 240 Hz so the answer is not frame-rate dependent.
export function settleTime({ stiffness = 157.9, damping = 25.13, mass = 1, from = 0, to = 1 } = {}) {
  const s = new Spring({ stiffness, damping, mass, x: from, v: 0 });
  s.setTarget(to);
  const dt = 1 / 240;
  const threshold = 0.001 * Math.max(1, Math.abs(to - from));
  let t = 0;
  let lastOutside = 0;
  while (t < 5) {
    s.step(dt);
    t += dt;
    if (Math.abs(s.x - to) >= threshold) lastOutside = t;
    if (t - lastOutside > 0.25) break; // inside the band for 0.25 s straight
  }
  return Math.round(lastOutside * 1000) / 1000;
}

// Apple's three springs, pre-sampled. Paste the `points` string straight
// into a CSS transition-timing-function.
export const APPLE_LINEAR = {
  smooth: { duration: 0.735, points: springToLinear({ stiffness: 157.9, damping: 25.13, duration: 0.735 }) },
  snappy: { duration: 0.7, points: springToLinear({ stiffness: 157.91, damping: 21.36, duration: 0.7 }) },
  bouncy: { duration: 0.82, points: springToLinear({ stiffness: 157.91, damping: 17.59, duration: 0.82 }) },
};
