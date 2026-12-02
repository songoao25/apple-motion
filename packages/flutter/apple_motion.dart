import 'package:flutter/physics.dart';
import 'package:flutter/widgets.dart';

/// Apple's motion system for Flutter (iOS 27 / macOS 27 values).
///
/// Flutter is the cleanest cross-platform Apple mapping in this library:
/// `SpringDescription.withDurationAndBounce` mirrors SwiftUI's
/// `duration` + `bounce` constructor exactly — same parameter names,
/// same defaults (500 ms / 0).
///
/// TWO RULES:
/// 1. Always use [AnimationController.unbounded]. A bounded controller
///    clamps to [0, 1] and silently eats overshoot — your bouncy spring
///    will look like a smooth one and you will not know why.
/// 2. Prefer explicit controllers + [SpringSimulation] over implicit
///    widgets (AnimatedContainer etc.). Implicit widgets restart on
///    retarget and do NOT preserve velocity; explicit controllers do.
class AppleMotion {
  /// Apple .smooth — the default. Most UI movement. Settle ~0.735 s.
  static const SpringDescription smooth = SpringDescription.withDurationAndBounce(
    duration: Duration(milliseconds: 500),
    bounce: 0,
  );

  /// Apple .snappy — toggles, menus, quick feedback. Settle ~0.70 s.
  static const SpringDescription snappy = SpringDescription.withDurationAndBounce(
    duration: Duration(milliseconds: 500),
    bounce: 0.15,
  );

  /// Apple .bouncy — playful / celebration only. Settle ~0.82 s.
  static const SpringDescription bouncy = SpringDescription.withDurationAndBounce(
    duration: Duration(milliseconds: 500),
    bounce: 0.3,
  );

  /// Apple interactive — gesture-following. Short duration, tracks 1:1.
  static const SpringDescription interactive = SpringDescription.withDurationAndBounce(
    duration: Duration(milliseconds: 150),
    bounce: 0.15,
  );

  /// Physics form — identical springs, expressed as mass/stiffness/damping.
  /// mass = 1, stiffness 158, damping 25 / 21 / 18.
  static const SpringDescription smoothPhysics =
      SpringDescription(mass: 1, stiffness: 158, damping: 25);
  static const SpringDescription snappyPhysics =
      SpringDescription(mass: 1, stiffness: 158, damping: 21);
  static const SpringDescription bouncyPhysics =
      SpringDescription(mass: 1, stiffness: 158, damping: 18);

  /// Build a spring from Apple's perceptual pair (duration + bounce).
  static SpringDescription fromDurationBounce(Duration duration, double bounce) =>
      SpringDescription.withDurationAndBounce(duration: duration, bounce: bounce);

  /// Create an unbounded controller. REQUIRED for springs — see rule 1.
  static AnimationController controller({required TickerProvider vsync}) =>
      AnimationController.unbounded(vsync: vsync);

  /// Animate a controller to [target] with [spring], preserving velocity.
  /// Pass the gesture release velocity so the spring keeps moving instead
  /// of restarting from zero speed.
  static void animateTo(
    AnimationController controller,
    SpringDescription spring,
    double target, {
    double velocity = 0,
  }) {
    controller.animateWith(
      SpringSimulation(spring, controller.value, target, velocity),
    );
  }
}
