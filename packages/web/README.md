# Web package

Apple's motion system for the web — three files, no framework required (except Motion itself, if you use it).

## Files

| File | What it is |
|---|---|
| [`spring.js`](spring.js) | Dependency-free 1-D spring integrator + Apple's three springs. Use it anywhere (vanilla JS, React, Vue, Svelte). |
| [`motion-presets.js`](motion-presets.js) | Motion (formerly Framer Motion) presets + Apple easing curves + React Spring equivalents. |
| [`linear-sampler.js`](linear-sampler.js) | Samples a spring into a CSS `linear()` easing function — runs on the compositor, zero JS during motion. |
| [`demo/index.html`](demo/index.html) | Runnable demo: click the track, switch presets, drag the sliders, race all four springs. Open it in a browser — no build step, no network. |

## Quick start — Motion (recommended)

```js
import { motion } from "motion/react";
import { AppleMotion } from "./motion-presets.js";

// Apple .smooth — most UI movement.
<motion.div animate={{ x: 100 }} transition={AppleMotion.smooth} />

// Apple .snappy — toggles, menus, quick feedback.
<motion.div animate={{ scale: 1.05 }} transition={AppleMotion.snappy} />

// Apple .bouncy — celebration only.
<motion.div animate={{ y: 0 }} transition={AppleMotion.bouncy} />
```

**Warning: Motion's defaults are NOT Apple.** Its default spring is stiffness 100 / damping 10 (damping ratio 0.5, 16.3% overshoot, 1.275 s settle) — far bouncier and slower than any Apple preset. Always pass one of the presets above explicitly.

## Quick start — dependency-free spring

```js
import { Spring, APPLE_SPRINGS } from "./spring.js";

const s = new Spring({ ...APPLE_SPRINGS.smooth, x: 0 });
s.setTarget(300); // optionally pass release velocity: s.setTarget(300, velocity)

function tick(now) {
  s.step(1 / 60);
  el.style.transform = `translateX(${s.x}px)`;
  if (!s.isSettled()) requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
```

## Quick start — CSS `linear()` (fire-and-forget only)

```js
import { APPLE_LINEAR } from "./linear-sampler.js";

el.style.transition =
  `transform ${APPLE_LINEAR.smooth.duration}s linear(${APPLE_LINEAR.smooth.points})`;
el.style.transform = "translateX(100px)";
```

This runs entirely on the compositor. But it **cannot retarget or keep velocity** — a mid-flight target change restarts from zero speed (visible hitch). For anything interruptible (drag, scrub, retarget), use the JS spring or Motion instead.

## Rules for the web

- Animate `transform` + `opacity` only. Never `width`/`height`/`top`/`left`.
- 120 Hz (ProMotion) means an 8 ms frame budget, not 16.7 ms. Measure on a mid-range phone.
- Respect `prefers-reduced-motion`: replace travel/zoom with a ~150 ms crossfade.
- Motion's `x`/`y`/`scale` shorthands run on the main thread — measure them on a mid-range phone before shipping.
