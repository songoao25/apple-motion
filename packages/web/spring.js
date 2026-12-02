// apple-motion — vanilla JS spring (no dependencies).
//
// A 1-D damped spring integrator, matching Apple's SwiftUI spring model.
// Parameters are the same as in tokens/motion.json:
//   stiffness k, damping c, mass m (default 1).
// Convert from Apple's perceptual pair with:
//   response = duration;  zeta = 1 - bounce  (bounce >= 0)
//   k = (2 * PI / response) ** 2
//   c = 4 * PI * zeta / response
//
// Integration is semi-implicit (symplectic) Euler, which is stable for
// springs at 60 Hz and 120 Hz step sizes. Use a fixed dt per frame
// (1/60 or 1/120) and sub-step if the frame time is large.
//
// Usage:
//   const s = new Spring({ stiffness: 157.9, damping: 25.13 });
//   s.setTarget(300);
//   // in rAF: s.step(dt); element.style.transform = `translateX(${s.x}px)`;
//   // s.isSettled() tells you when to stop the loop.

export function springParamsFromDurationBounce(duration, bounce = 0) {
  const response = duration;
  const zeta = bounce >= 0 ? 1 - bounce : 1 / (1 + bounce);
  const k = Math.pow((2 * Math.PI) / response, 2);
  const c = (4 * Math.PI * zeta) / response;
  return { stiffness: k, damping: c, dampingRatio: zeta, response };
}

export function springParamsFromDampingRatio(response, dampingRatio) {
  const k = Math.pow((2 * Math.PI) / response, 2);
  const c = (4 * Math.PI * dampingRatio) / response;
  return { stiffness: k, damping: c, dampingRatio, response };
}

// Apple's three springs (mass = 1). Values from tokens/motion.json.
export const APPLE_SPRINGS = {
  smooth: { stiffness: 157.9, damping: 25.13, dampingRatio: 1.0, duration: 0.5, bounce: 0 },
  snappy: { stiffness: 157.91, damping: 21.36, dampingRatio: 0.85, duration: 0.5, bounce: 0.15 },
  bouncy: { stiffness: 157.91, damping: 17.59, dampingRatio: 0.7, duration: 0.5, bounce: 0.3 },
};

export class Spring {
  constructor({ stiffness = 157.9, damping = 25.13, mass = 1, x = 0, v = 0 } = {}) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.mass = mass;
    this.x = x;
    this.v = v;
    this.target = x;
  }

  setTarget(target, velocity = null) {
    this.target = target;
    // Velocity handoff: when retargeting mid-flight (e.g. on gesture
    // release), pass the release velocity so the spring keeps moving
    // instead of restarting from zero speed. This is what makes Apple
    // motion feel fluid rather than "fine".
    if (velocity !== null) this.v = velocity;
  }

  step(dt) {
    // Sub-step so a long frame (e.g. 100 ms after a hitch) cannot
    // destabilise the integrator. 8 ms sub-steps are safe for k <= ~1000.
    const sub = Math.max(1, Math.ceil(dt / 0.008));
    const h = dt / sub;
    for (let i = 0; i < sub; i++) {
      const a = (-this.stiffness * (this.x - this.target) - this.damping * this.v) / this.mass;
      this.v += a * h;
      this.x += this.v * h;
    }
    return this.x;
  }

  isSettled(epsilon = 0.001) {
    return Math.abs(this.x - this.target) < epsilon && Math.abs(this.v) < epsilon;
  }

  snap() {
    this.x = this.target;
    this.v = 0;
  }
}

// Convenience: animate a value to a target, calling `onUpdate(x)` every
// frame until settled. Returns a cancel function.
export function animateSpring({ from = 0, to = 1, spring = APPLE_SPRINGS.smooth, velocity = 0, onUpdate, onDone } = {}) {
  const s = new Spring({ stiffness: spring.stiffness, damping: spring.damping, x: from, v: velocity });
  s.setTarget(to);
  let raf = 0;
  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    s.step(dt);
    if (onUpdate) onUpdate(s.x);
    if (s.isSettled()) {
      if (onUpdate) onUpdate(s.target);
      if (onDone) onDone();
      return;
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}
