# Windows package

Apple's motion system for WinUI / Windows App SDK — via Composition springs.

## The API

Windows.UI.Composition / Microsoft.UI.Composition has a real spring: `Spring* NaturalMotionAnimation`, with `DampingRatio` + `Period`. `Period` is "the time for the spring to complete a single oscillation" — i.e. Apple's *response*. `DampingRatio` is Apple's damping ratio (ζ).

```csharp
using AppleMotion;
using Microsoft.UI.Composition;
using Microsoft.UI.Xaml.Hosting;

// Get the Visual for a XAML element, then spring its Scale.
var visual = ElementCompositionPreview.GetElementVisual(myButton);
AppleMotion.AnimateScale(visual, new Vector3(1.05f, 1.05f, 1f));

// Or build the spring yourself and start it on any property.
var compositor = visual.Compositor;
var spring = AppleMotion.SnappyVector3(compositor);
spring.FinalValue = new Vector3(0f, 200f, 0f);
visual.StartAnimation("Offset", spring);
```

## The parameters

| Spring | DampingRatio | Period | Settle |
|---|---|---|---|
| smooth | 1.0 | 500 ms | ~0.735 s |
| snappy | 0.85 | 500 ms | ~0.70 s |
| bouncy | 0.7 | 500 ms | ~0.82 s |
| interactive | 0.85 | 150 ms | tracks 1:1 |

## Unverified — read this

The `Period ≡ response` mapping is **derived from the definitions** of the two quantities (both = undamped period), **not stated by Apple or Microsoft**. Verify on device; a 500 ms Period may feel slower than expected in WinUI's compositor.

## Gotchas — Windows is the weakest port

1. **No declarative API.** There is no `withAnimation`-style call — you create the animation off the `Compositor`, set properties, and call `StartAnimation` on a `Visual`. XAML-level animation is mostly keyframe/easing (Fluent), so Apple-like springs require dropping to Composition/Interop for most controls.
2. **No Apple-like presets ship with WinUI.** That is what this package is for.
3. **`Period` is not a duration.** A 500 ms-period spring settles in ~700 ms+, like Apple's. Do not shorten Period to "make it faster" without also checking overshoot, since Period and DampingRatio interact.
4. **Community examples are bouncier and faster than Apple.** Examples using `Period = 250 ms, DampingRatio = 0.6` for a button scale are not an Apple match — do not copy them.
5. **For WPF / Electron / Tauri on Windows, use the web package** (Motion / CSS `linear()`) instead — there is no Composition spring there.
