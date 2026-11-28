# Android 17: React Native 0.88.1 device verification

Independent release-build checks for [#60316](https://github.com/react/react-native/issues/60316) and [#60338](https://github.com/react/react-native/issues/60338). Environment: Pixel 6 ARM64 emulator, Android 17 / API 37, build CE2A.260420.051.A2, English (US), font scale 1.0 and default left-to-right layout. No physical device or iOS result is claimed.

## TalkBack

TalkBack 17.0.0.889642762, Google’s en-US offline voice. In one app we compared a native React Native Switch, an accessible custom switch, and the [reporter’s two unchanged components](https://github.com/Omniakhalid/TestTalkBackToggle/tree/c228b80972d893fb15adb33a5b60986b32ff64f6/src/components). Model changes were logged independently of speech. We focused each control with an emulated touchscreen tap and activated it with double-taps. The audio below is the emulator’s output, recorded through its audio stream. No microphone recording was used. Automatic transcription was used as an aid; the raw clips are the evidence.

| Control | On first focus | After off → on / on → off | Return focus while on |
|---|---|---|---|
| Native Switch | [Off, native switch](speech/native-focus.wav) | [Spoken response on activation](speech/native-on.wav) / [off](speech/native-off.wav). The short on-clip transcription is ambiguous; both directions produced speech. | Not separately measured while on. |
| Custom accessible View | [Off, custom switch](speech/custom-focus.wav) | [On](speech/custom-on.wav) / [off](speech/custom-off.wav): brief non-speech feedback, no discernible state announcement. | [Checked/on on refocus](speech/custom-refocus-on.wav). |
| Reporter’s toggle | [Off, reporter switch](speech/reporter-focus.wav) | [On](speech/reporter-on.wav) / [off](speech/reporter-off.wav): same result. | [Checked/on on refocus](speech/reporter-refocus-on.wav). |

[Actual state transitions](switch-states.log) cover both directions for all three controls. The words “On” and “Off” in the custom clip links label the state transition, not a claim that those words were spoken. The native and custom controls also changed visually with TalkBack disabled. This isolates the missed announcement on these configurations, but does not show which layer should send it. The reporter tested #59009 separately; do not attribute that test to this run.

The same touch sequence on RN 0.90.0-nightly-20261128-32260ddbe gave the same activation result: all three controls changed on and off; only the native switch produced speech after activation. [Nightly gesture recordings](speech-nightly/) · [state transitions](switch-states-nightly.log). Refocus while on was tested separately on 0.88.1 only.

## Text baseline

The [unmodified reporter fixture at 1efb98ca](https://github.com/YevheniiKotyrlo/text-baseline-leaves-out-padding/tree/1efb98ca266ae983c6bec6b8ba99cb8f6698d7ef) was built as an ARM64 Android release with Fabric enabled. Both text elements reported y=0; B’s glyph sits lower in the [screenshot](baseline-original.png). The [log](baseline-original.log) records different heights. The reporter’s verdict script exits 1, its documented “bug reproduced” result.

| RN 0.88.1 control | A y (dp) | B y (dp) |
|---|---:|---:|
| No padding | 0 | 0 |
| Only B has 30 dp top padding | 0 | 0 (expected A=30, B=0) |
| Only B has 30 dp bottom padding | 0 | 0 |
| Mixed-size text in a constrained 54 dp row | 0 | 8.38 |

[Control logs](baseline-controls.log) · [Control screenshot](baseline-controls.png). The wrapped row is a comparison case, not a claim of pixel-perfect baseline equality. The layout result uses the default release configuration of the fixture; alternate prepared-text configurations were not independently forced.

The [unchanged nightly reporter fixture at fd8eed33](https://github.com/YevheniiKotyrlo/text-baseline-leaves-out-padding/tree/fd8eed33273fac79f0167fee1175e98390af7e31) reproduced the same A=0, B=0 on RN 0.90.0-nightly-20261128-32260ddbe. [Nightly screenshot](baseline-nightly.png) · [original input log](baseline-nightly.log) · [nightly controls](baseline-nightly-controls.log). The [single commit from this nightly to the reviewed main](https://github.com/react/react-native/compare/32260ddbe...94aee19ac970738bb3740af49295f42cea8c19e2) changed only BackgroundImageDrawable and its test. The installed binary was the nightly, not a source build of main.

## Repeating the checks

Use the reporter’s lockfiles and the pinned revisions above. For the original text case, run its reproduce-android.sh on an ARM64 device. For the comparisons, [controls.js](controls.js) is the test entry: put it and [TalkBackComparison.jsx](TalkBackComparison.jsx) in a subdirectory of the reporter’s ReproducerApp; copy the toggle reporter’s src/components into that subdirectory as reporter-components. Build with ENTRY_FILE relative to ReproducerApp. The fixture logs each boolean after React commits a change; compare those logs with the separate audio recordings. Wait for the screen reader to initialize before focusing the controls.

## Enabled accessibility service IDs — PR #57864

Built RNTester as an ARM64 release directly from [PR head b33ed0ec](https://github.com/react/react-native/pull/57864/commits/b33ed0ec752bac7c4907fabd2d9a25d99dfb4cd8), using the checkout’s pinned stable Hermes compiler, with [a temporary RNTester entry](services-test.js) as the only JS fixture. In a fresh process with TalkBack enabled, the no-argument and FEEDBACK_SPOKEN (1) calls each returned com.google.android.marvin.talkback/.TalkBackService. After disabling TalkBack and relaunching, each returned an empty list. [Enabled log](services-enabled.log) · [Disabled log](services-disabled.log). No second service was enabled, so this check does not demonstrate how two different feedback masks partition multiple services.
