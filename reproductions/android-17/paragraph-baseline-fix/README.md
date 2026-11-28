# Fabric Text baseline: Android regression test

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

These are Android results. The [separate iOS simulator run](https://github.com/ecryptoguru/react-native/actions/runs/46179735097) uses a workflow on the fork; the upstream source change contains no workflow or dependency changes.
