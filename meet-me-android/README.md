# Meet Me — Android application

Capacitor 8.7.1 packages the current static Meet Me website in `../meet-me` as a native Android WebView app. Website files and the Cloudflare Pages deployment are not modified. The application ID is `com.meetme.community`.

## Requirements

- 64-bit Windows 10/11, Node.js 22 or newer, and npm.
- Android Studio Otter (2025.2.1) or newer; select JDK 21 as the Gradle JDK.
- Android SDK Platform 36, Build-Tools 36.0.0, Platform-Tools; an Android 7.0+ device (API 24+) or emulator.
- Internet access for initial npm/Gradle downloads and online Meet Me features.

The native project targets and compiles against API 36. The Gradle wrapper pins Gradle 8.14.3 and its distribution checksum; `package-lock.json` pins the JavaScript dependencies.

## Windows: prepare and open Android Studio

From a checkout of this branch, open PowerShell in `meet-me-android/`:

```powershell
node -v
npm -v
npm ci
npm run android:sync
npm run android:open
```

The native `android/` source is already present, so do not run `cap add android` again. Install the SDK in Android Studio (Tools > SDK Manager), select JDK 21 in Gradle settings, and let Gradle sync finish. The wrapper stages only the website runtime assets in `www/`; it excludes the old downloaded APK, search verification files, and backend source. After changing the website, run `npm run android:sync` before building.

## APK and Android App Bundle

- In Android Studio select the `debug` variant and use **Build > Generate Bundle(s) / APK(s) > Generate APK(s)**. Alternatively, run `npm run android:build` with a configured JDK/SDK. The debug APK is `android/app/build/outputs/apk/debug/app-debug.apk`.
- `npm run android:bundle` builds an **unsigned** release AAB for compilation verification at `android/app/build/outputs/bundle/release/app-release.aab`.
- For distribution, choose **Build > Generate Signed Bundle / APK**, select the Android App Bundle and `release` variant, and select the real upload keystore. If you have an existing Play app, use its registered upload key and confirm its application ID. For a new Play listing, create and securely back up your upload key and enroll in Play App Signing. Never commit keys, passwords, or signing properties.

The debug APK and unsigned AAB are verification artifacts, not production release files. The existing website's `Meet-Me-1.3.apk` is a different debug-signed Android package (`io.github.yogeshdev02.meetme`, manifest version 1.2); this wrapper preserves the PR's distinct package ID and does not replace or upgrade that installed application. Do not assume the existing key is compatible.

## Verification checklist

- `npm ci` succeeds, `npm run android:sync` copies the latest web assets and Gradle sync has no errors.
- Build `assembleDebug` and `bundleRelease`; check the APK's package, min/target SDK and signature. CI builds both variants without production signing credentials.
- Install the debug APK on a real Android phone and check startup, login, posts/messages, file uploads, camera and microphone permissions, voice/video calls, and deep links. Confirm network access and backend authentication/CORS redirects for the Capacitor local origin.
- Background push is **not implemented by this wrapper**. Native FCM/push integration and server-side device registration must be configured and tested separately before promising closed-app delivery.
- Test the signed release on devices and use Play Console internal testing before production. Confirm permissions, privacy policy, Data Safety disclosures and Play Console requirements. The AAB generated without signing is not upload-ready.

## Source and generated files

Commit the native Android project, Gradle wrapper and lockfile; do not commit `node_modules/`, `www/`, synced web assets, Gradle outputs, APK/AAB binaries, SDK paths, keystores or secrets. iOS native packaging still requires macOS/Xcode. The existing PWA is unaffected.
