# React Native #60316: Android switch activation

[Issue](https://github.com/react/react-native/issues/60316) · [Related PR #59009](https://github.com/react/react-native/pull/59009) · [Earlier stable and nightly reproductions](../README.md#talkback)

I compared three ARM64 RNTester release builds from [React Native main at 94aee19](https://github.com/react/react-native/commit/94aee19ac970738bb3740af49295f42cea8c19e2). They used the same Android 17/API 37 emulator, TalkBack 17.0.0.889642762, English (US) offline voice and fixture. The comparison includes a native Switch, a custom accessible View and the reporter’s PermissionItem/Toggle. Each control changed to on and then off in every run; the React state log and Android events were captured separately from the emulator’s audio.

| Renderer change tested | Native switch | Custom accessible View | Reporter’s toggle |
|---|---|---|---|
| [Related PR only](node-description/): [BilalWalker’s unmodified PR diff at 09a1a811](https://github.com/react/react-native/pull/59009/commits/09a1a81166c822c8bc692c973d3ccf93b776cfae) applied to main | Speech in both directions | No state speech | No state speech |
| [Notification only](notification-only/): signal a state-description change on a focused switch after its Boolean checked state changes | Speech in both directions | No state speech | No state speech |
| [Both changes together](both/) | Speech in both directions | State speech after both activations | State speech after both activations |

**Compare the same gesture:** custom switch on [with the related PR only](node-description/custom-on.wav), [with the notification only](notification-only/custom-on.wav) and [with both](both/custom-on.wav). The reporter’s off gesture [without](node-description/reporter-off.wav) and [with](both/reporter-off.wav) the notification shows the same difference. Each directory has six original WAV recordings and an event log.

The native switch sent both state-description (64) and checked-state (8192) change events. With the related PR alone, the simple custom control sent a generic ViewGroup click. The [diagnostic patch](notification-probe.patch) adds the state-description event on a real checked transition. The [combined trace](both/events.txt) shows one such event for each activation of the simple custom switch. The [test observer](Observer.java) uses [a package filter](observer-policy.xml); it cannot retrieve window contents. The audio is the emulator’s output, not microphone audio.

The node-description change is the other PR author’s work. The notification patch is a diagnostic for this issue, not a proposed independent or merged fix. This tests API 37, one TalkBack version, English and switch roles. It does not establish checkbox/radio behavior, other Android releases, or the right framework API for posting the event.
