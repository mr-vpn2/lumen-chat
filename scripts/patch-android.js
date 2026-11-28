// Adds the permissions/features Lumen Chat needs to the Capacitor-generated
// AndroidManifest.xml. Safe to run repeatedly. Does NOT touch www/.
const fs = require("fs");
const path = require("path");

const file = path.join("android", "app", "src", "main", "AndroidManifest.xml");
if (!fs.existsSync(file)) {
  console.error("Missing " + file + " - run `npx cap add android` first.");
  process.exit(1);
}
let xml = fs.readFileSync(file, "utf8");

const lines = [
  '<uses-permission android:name="android.permission.INTERNET" />',
  '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />',
  '<uses-permission android:name="android.permission.CAMERA" />',
  '<uses-permission android:name="android.permission.RECORD_AUDIO" />',
  '<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />',
  '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />',
  '<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />',
  '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
  '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
  '<uses-feature android:name="android.hardware.camera" android:required="false" />',
  '<uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />',
  '<uses-feature android:name="android.hardware.microphone" android:required="false" />',
  '<uses-feature android:name="android.hardware.location" android:required="false" />',
];

const key = (l) => (l.match(/android:name="([^"]+)"/) || [])[1];
const missing = lines.filter((l) => !xml.includes('android:name="' + key(l) + '"'));
if (missing.length) {
  xml = xml.replace("</manifest>", "    " + missing.join("\n    ") + "\n</manifest>");
}

// Keep the chat input visible when the keyboard opens.
if (!/windowSoftInputMode/.test(xml)) {
  xml = xml.replace(/<activity\b/, '<activity android:windowSoftInputMode="adjustResize"');
}

fs.writeFileSync(file, xml);
console.log("AndroidManifest.xml patched (" + missing.length + " entries added).");
