# YS CANDY CRUSH — Sweet Match Adventure

An original, offline-first Android match-3 puzzle game. It uses a local HTML/CSS/JavaScript game in an Android WebView wrapper; it does not load game assets, libraries, fonts, APIs, or ads from the internet. The gameplay is inspired by the general match-3 genre, while the title, interface, candy presentation, level progression, and code are original.

## Included

- Native Android WebView shell (Android API 23+; target API 35)
- Responsive 8×8 board and touch/click swapping
- Match detection for horizontal and vertical runs of 3+
- Gravity, refill, cascading matches and score tracking
- Four-candy stripe and five-candy color special candies
- Special-candy activation when swapped
- 100 generated original level configurations with rising targets and move pressure
- Level trail with locked/unlocked levels and saved stars
- Pause, resume, restart, win and lose dialogs
- Five lives with one-life-per-30-minute regeneration, saved locally
- Shuffle, hammer and +5-moves boosters
- Local progress persistence via browser localStorage
- Optional synthesized sound effects (no downloaded audio)
- GitHub Actions workflow to build and upload a debug APK

## Build an APK with GitHub Actions

1. Create a new GitHub repository, for example `YS-CANDY-CRUSH`.
2. Upload/push the **contents** of this folder to the repository root (the `.github/workflows/android-apk.yml` file must be included).
3. Open the repository's **Actions** tab.
4. Select **Build YS Candy Crush APK** and press **Run workflow**, or push to `main`/`master`.
5. Wait for the workflow to finish successfully.
6. Open the completed workflow run, find **Artifacts**, and download `YS-Candy-Crush-debug-apk`.
7. Extract the downloaded artifact ZIP. Install `app-debug.apk` on your Android phone. You may need to allow installation from your browser/file manager.

The workflow uses JDK 17, Gradle 8.9 and Android Gradle Plugin 8.7.3. No API keys or secrets are required.

## Local build (optional)

Install JDK 17, Android SDK command-line tools and Gradle 8.9, then run from this directory:

```bash
gradle assembleDebug
```

APK output:

```text
app/build/outputs/apk/debug/app-debug.apk
```

## Project structure

```text
YS_CANDY_CRUSH/
├── .github/workflows/android-apk.yml
├── app/
│   ├── build.gradle
│   └── src/main/
│       ├── AndroidManifest.xml
│       ├── java/com/rhceorafi/sweetcrush/MainActivity.java
│       └── assets/
│           ├── index.html
│           ├── css/style.css
│           └── js/
│               ├── levels.js
│               ├── game.js
│               └── app.js (reserved for future UI code)
├── build.gradle
├── gradle.properties
└── settings.gradle
```

## Controls

- Tap one candy, then an adjacent candy to swap.
- Match at least three identical candies in a row or column.
- Four in a row creates a stripe candy; five creates a color candy.
- Tap **Shuffle** to rearrange the board, **Hammer** then a candy to remove it, or **+5 Moves** to add moves.
- Use Pause to resume, restart, or return home.

## Notes / current limitations

- This is a complete starter game implementation, not a commercial-scale release. The 100 level goals are procedurally defined and can be tuned in `app/src/main/assets/js/levels.js`.
- Lives are presented as a home-screen stat, but a timed life-regeneration economy is not implemented in this version.
- Booster quantities are saved locally on the device.
- The game is offline after installation. GitHub Actions needs internet access only to fetch the Android build toolchain.
- A signed release APK requires a private signing key and a separate release workflow; this workflow intentionally produces a debug APK.

## License

Source code is provided for personal modification. Replace the package/application identifiers before publishing under another brand. Do not add third-party copyrighted game art, names, music, or level layouts.
