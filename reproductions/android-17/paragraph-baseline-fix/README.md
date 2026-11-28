# Fabric Text baseline: Android and iOS regression tests

[Issue #60338](https://github.com/react/react-native/issues/60338) · [Original source](https://github.com/react/react-native/commit/94aee19ac970738bb3740af49295f42cea8c19e2) · [Fix and RNTester regression test](https://github.com/ecryptoguru/react-native/commit/ae6214181484b6be27ef9614a53b61ffea3f3ead)

I built RNTester in release mode from source and ran it on the same Android 17 (API 37), ARM64 emulator before and after the C++ change. Both builds included the same two copies of “Aa” in a baseline-aligned row. The left text has 8 dp of bottom padding. The right text has 20 dp of top padding and a 4 dp top border. If the glyphs align, the left box starts 24 dp below the right one. The screen reports the difference between the two native layout coordinates.

| Build | Measured top edge difference | Maestro assertion: 24 dp |
|---|---:|---|
| [Original screenshot](android-original.png) | 0 dp | Failed |
| [Fixed screenshot](android-fixed.png) | 24 dp | Passed |

The [Maestro transcript](android-maestro.txt) includes the navigation and the assertion for each build. Run the same test on an emulator with RNTester installed:

```sh
maestro test -e APP_ID=com.facebook.react.uiapp packages/rn-tester/.maestro/text-baseline-insets.yml
```

I also used the [original control rows](../controls.js) in a separate Android release build of the patched renderer. The 30 dp top-only case moved the unpadded box by 29.71 dp after pixel rounding. The no-padding and bottom-only rows both stayed at 0/0, and the wrapped row stayed at 0/8.38 dp, matching the earlier nightly measurements. [Patched control output](android-fixed-controls.txt).

## iOS simulator

The [public verification run](https://github.com/ecryptoguru/react-native/actions/runs/46179735097) built RNTester in Release from source using Xcode 26.6 (17F113), then installed each build on the same iPhone 17 Pro simulator running iOS 26.2. The source of the renderer, RNTester example and test in the patched build matches [upstream PR #60377](https://github.com/react/react-native/pull/60377). One fork-only workflow built the original renderer and the corrected renderer in sequence.

| Simulator measurement | Observed result |
|---|---|
| [Original screenshot](ios-original.png) | 0 points; original-value assertion passed |
| [Corrected screenshot](ios-fixed.png) | 24 points; regression assertion passed |

[Simulator and Maestro output](ios-maestro.txt). The expected inset is 20 points of top padding plus 4 points of border. Both platforms showed the same change. No physical iPhone was used.
