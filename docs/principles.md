# Principles — Apple's HIG motion principles, ported

These are the Human Interface Guidelines' **motion** principles only (HIG — Motion). The rest of HIG (layout, typography, colour, icons) is out of scope for this library.

Source: https://developer.apple.com/design/human-interface-guidelines/motion

## HIG principles (verbatim in spirit)

1. **Add motion purposefully.** Motion should help people understand what is happening and where they are. Never add motion for decoration alone.
2. **Make it optional.** Motion must never be the sole carrier of information. People who turn motion off must still get everything.
3. **Give realistic feedback that follows gestures.** Motion responds to what the person just did, in the direction they did it, at the speed they did it.
4. **Be brief and precise.** Short, exact motion. Long animations feel slow; imprecise ones feel broken.
5. **Avoid motion on frequently-used interactions.** The more often someone does something, the less motion it should have — it becomes friction.
6. **Let people cancel motion.** A transition must be interruptible; the person can change their mind mid-flight and the interface follows.
7. **Liquid Glass responds more strongly to direct touch than to a trackpad.** (iOS 27 / macOS 27.) The same gesture carries more energy on touch.
8. **Games should target 30–60 fps.** (Motion that cannot hold its frame rate is worse than no motion.)

## Under Reduce Motion

When the system Reduce Motion setting is on:

- Tighten springs (kill bounce).
- Track gestures directly instead of animating after them.
- Avoid depth / z-axis animation.
- Replace x/y/z moves with fades.

Reduced motion is not optional. Follow the system setting on every platform (`prefers-reduced-motion` on web, `accessibilityReduceMotion` on iOS, "Remove animations" on Android, `reduceMotion: System` in Reanimated).

## Behavioural rules (WWDC 2018/803 + WWDC 2023/10158)

These are the rules that make Apple's motion feel fluid rather than merely "animated":

1. **Springs, not curves.** A spring maintains continuity for static cases *and* for cases with an initial velocity. A fixed curve restarts from zero speed on retarget — a spring does not.
2. **Respond on pointer-down, not click/release.** The interface reacts the moment the finger lands.
3. **Track 1:1 during the gesture.** While the finger moves, the object follows it exactly — no lag, no spring yet.
4. **Velocity handoff.** When the gesture ends, the spring's initial velocity equals the release velocity. Measure over the last 50–100 ms of pointer samples; normalise by remaining distance for APIs that want relative velocity.
5. **Bounce is earned by momentum, not by component type.** Tap-opened menus/modals: bounce 0 / damping ratio 1.0. Flick/throw/drag-release: bounce 0.15–0.2 / damping ratio 0.8–0.85. Bounce above 0.4 is for celebration only.
6. **Never let colour or opacity overshoot.** Damping ratio 1.0 for every non-spatial property. An overshooting fade reads as flicker.
7. **Animate from the presentation value, never the target value.** If an animation is interrupted, the new one starts from where the object *is*, not where it was going.
8. **Animate transform + opacity only.** Never width/height/top/left. Blur/backdrop-filter is GPU-expensive — do not animate it.
