# Skilleaze CV app (iOS and Android)

A Capacitor app that opens the live site, https://cvbuilder.skilleaze.com, inside a native shell.
Every change to the website shows in the app at once; the app only needs a new store release
when something in this folder changes.

- App name: Skilleaze CV · ID: `com.skilleaze.cvbuilder`
- Website side: `/app-bridge.js` (loaded only when the user agent has `SkilleazeCVApp`) and `/app-auth.html`.

What the app adds to the site:
- **Google sign-in** opens in the phone's browser (Google blocks it inside apps) and comes back through
  `com.skilleaze.cvbuilder://auth`, then finishes on the page that started it.
- **PDF and Word downloads** open the share sheet (Save to Files, Drive, WhatsApp, email).
- **No buying in the app**: prices, trial buttons and checkout are hidden; a download without a plan shows
  "Downloads need an active plan".
- Offline screen, splash, icons, Android back button.

## Build

Needs Node 24+.

    npm ci
    npx cap sync

Android: `npm run android:debug` (APK in `android/app/build/outputs/apk/debug/`), or open `android/` in Android Studio.
iOS: on a Mac with Xcode, `npx cap open ios`, choose your team under Signing, then Product > Archive.

GitHub Actions (`.github/workflows/mobile-app.yml`) builds both on every change here. To send an iOS build to
TestFlight from GitHub, add the secrets APPLE_TEAM_ID, ASC_KEY_ID, ASC_ISSUER_ID and ASC_KEY_P8 (an App Store Connect
API key with App Manager access), then run the workflow with "Upload a signed iOS build to TestFlight".

Icons and splash come from `assets/`; regenerate with `npm run assets`.
