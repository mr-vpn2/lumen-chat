# Lumen Chat – Android APK

Your web app lives untouched in `www/index.html`.
If you have `logo 2.jpg`, copy it into `www/` next to index.html (it is only the favicon).
For a custom launcher icon, add a 1024x1024 PNG at `assets/icon.png`.

## Option A – GitHub Actions (no PC tools)
1. Create a new GitHub repo, upload everything in this folder (including the hidden `.github` folder).
2. Open the repo > Actions > "Build Android APK" > Run workflow (it also runs on every push).
3. When it turns green, open the run and download `LumenChat-debug-apk` (zip) from Artifacts. Unzip to get `app-debug.apk`.

## Option B – Local build
Requirements: Node 18+ (20 recommended), JDK 17, Android SDK (Android Studio installs it; set ANDROID_HOME).

    npm install
    npx cap add android
    node scripts/patch-android.js
    npx cap sync android
    cd android
    ./gradlew assembleDebug          # Windows: gradlew.bat assembleDebug

APK: android/app/build/outputs/apk/debug/app-debug.apk

After editing www/index.html later: `npx cap sync android` then rebuild.
