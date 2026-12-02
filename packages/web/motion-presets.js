// apple-motion — Motion (formerly Framer Motion) presets.
//
// Motion's `visualDuration` + `bounce` API is the same perceptual model as
// SwiftUI's `duration` + `bounce`. That is why Motion is the closest web
// library to Apple's feel — WHEN configured with Apple's parameters.
//
// WARNING: Motion's defaults are NOT Apple. Its default spring is
// stiffness 100 / damping 10 (damping ratio 0.5, 16.3% overshoot, 1.275 s
// settle) — far bouncier and slower than any Apple preset. Always pass one
// of the presets below explicitly. Never ship Motion's default.
//
// Install: npm install motion
// Import:  import { motion } from "motion/react";
//
// Usage:
//   <motion.div
//     animate={{ x: 100 }}
//     transition={AppleMotion.smooth}
//   />
//
// For pointer-following (drag, scrub), use a spring on the value instead:
//   const x = useSpring(sourceX, { stiffness: 158, damping: 25 });

export const AppleMotion = {
  // Apple .smooth / default — most UI movement.
  // SwiftUI: duration 0.5, bounce 0, damping ratio 1.0, settle 0.735 s.
  smooth: { type: "spring", visualDuration: 0.5, bounce: 0 },

  // Apple .snappy — toggles, menus, quick feedback.
  // SwiftUI: duration 0.5, bounce 0.15, damping ratio 0.85, settle 0.70 s.
  snappy: { type: "spring", visualDuration: 0.4, bounce: 0.15 },

  // Apple .bouncy — playful / celebration only.
  // SwiftUI: duration 0.5, bounce 0.30, damping ratio 0.7, settle 0.82 s.
  bouncy: { type: "spring", visualDuration: 0.5, bounce: 0.3 },

  // Interactive — gesture-following (drag, scrub). Short response so the
  // spring tracks the finger 1:1.
  interactive: { type: "spring", visualDuration: 0.15, bounce: 0.15 },
};

// Physics form — identical springs, expressed as stiffness/damping.
// Use these with useSpring() or any API that takes the physical triple.
export const AppleMotionPhysics = {
  smooth: { type: "spring", stiffness: 158, damping: 25 },
  snappy: { type: "spring", stiffness: 158, damping: 21 },
  bouncy: { type: "spring", stiffness: 158, damping: 18 },
  interactive: { type: "spring", stiffness: 1750, damping: 71 },
};

// Apple's four Core Animation easing curves, as cubic-bezier arrays.
// Use these for non-spring (timed) transitions. The default duration for
// UIView.animate with no options is easeInEaseOut at 0.35 s.
export const AppleEasing = {
  default: [0.25, 0.1, 0.25, 1], // = CSS `ease`
  easeIn: [0.42, 0, 1, 1], // = CSS `ease-in`
  easeOut: [0, 0, 0.58, 1], // = CSS `ease-out`
  easeInEaseOut: [0.42, 0, 0.58, 1], // = CSS `ease-in-out`
};

export const AppleEasingCss = {
  default: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  easeIn: "cubic-bezier(0.42, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.58, 1)",
  easeInEaseOut: "cubic-bezier(0.42, 0, 0.58, 1)",
};

// React Spring equivalent (if you use react-spring instead of Motion).
// Its default (tension 170 / friction 26, damping ratio 0.997, 0.705 s) is
// numerically the closest out-of-the-box match to SwiftUI .smooth —
// closer than Motion's default. But it has no duration/bounce API.
export const AppleReactSpring = {
  smooth: { mass: 1, tension: 158, friction: 25 },
  snappy: { mass: 1, tension: 158, friction: 21 },
  bouncy: { mass: 1, tension: 158, friction: 18 },
};
