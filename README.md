# ColorNote — mobile E2E

WDIO + Appium end-to-end tests. Android only for now. APK path: `apps/android/Test.apk`.

## How to run

Requirements: Node 18+, running emulator (`adb devices`), Appium.

```bash
npm run test:android:first-launch
npm run test:android:main
npm run test:android:note-smoke
npm run test:android
```

For first-launch tests, `AUTO_GRANT_PERMISSIONS=false` is required — otherwise the system notification popup won't show. The `test:android:first-launch` script already sets this.

---

## Challenges and fixes

**Wrong activity** — docs had the wrong launcher class. Found the correct one via `adb shell cmd package resolve-activity`: `com.socialnmobile.colornote.activity.Main`.

**WDIO on Windows** — failed due to missing `@esbuild/win32-x64`. Added it to devDependencies.

**Reinstalling APK on every run** — hit `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. For regular runs use `NO_RESET=true` + `SKIP_APP_INSTALL=true`.

**Flaky main screen tests** — after switching tabs, the next test sometimes didn't start on Notes. Fixed with `restartApp()` in `beforeEach`.

**Deleting a note** — long press via `getRect` didn't work in WDIO. `mobile: longClickGesture` works reliably.

**"Saved" toast** — without `enableNotificationListener` the toast isn't visible in the UI tree. Enabled it in capabilities and added polling.

**"Don't allow" button text** — the app uses a typographic apostrophe `’`, not a straight `'`. We use unicode `\u2019` in test data.

**Selection counter** — can't assert `1/1` when old notes are left on the emulator. We check the `1/N` format instead.

**Sort popup** — the test shouldn't require an empty state. Waiting for the Sort button and verifying the popup separately is enough.

---

## Implementation decisions

**Page Object Model** — specs contain steps only; UI logic lives in page objects. Locators and expected texts are in separate files.

**First launch split out** — notifications and welcome onboarding moved to `FirstLaunchPage` so main screen doesn't get bloated.

**Note smoke tests** — three independent tests (each creates its own note) plus one end-to-end create → edit → delete flow. Easier to debug, still covers the full user path.

**Delete flow** — long press on the list → Delete in the bottom toolbar → OK, not via the in-note menu.

**First launch handling** — popup and onboarding are dismissed only when actually visible. Regular runs assume onboarding is already completed.

**Unique note titles** — timestamp suffix on titles so runs don't interfere with each other.

---

## Limitations

- iOS not implemented — locator stubs only.
- first-launch tests clear app data on every run (`pm clear`).
- Notes are found by title text — can miss with similar names.
- Not automated: full tutorial flow, Calendar/Search/More tabs.
- No CI yet — local runs only, one instance at a time.

Last green run: **20/20** (firstLaunch 9, mainScreen 7, noteSmoke 4), emulator-5554, Android 16.
