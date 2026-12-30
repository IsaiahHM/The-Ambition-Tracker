# The Ambition Tracker — iOS & Android Native App + Widget Setup Guide

This project is pre-configured for **Capacitor** (`com.ambitiontracker.app`) with:
- Unified JS native bridge (`js/native-bridge.js`) for shared widget storage, haptics, and offline daily reminders.
- Complete **iOS WidgetKit** Swift code (`native/ios/`) supporting Medium (4×2) and Small (2×2) interactive widgets with Prev/Next arrows and `+Increment` / milestone buttons.
- Complete **Android AppWidget** Kotlin + XML code (`native/android/`) supporting Medium (4×2) and resizable Small (2×2) interactive home-screen widgets.

---

## 1. Install Prerequisites (One-Time on Your Mac)

1. **Node.js (LTS)**: Download and install from https://nodejs.org/
2. **For iPhone (iOS)**: Install **Xcode** from the Mac App Store, then run:
   ```bash
   sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
   ```
3. **For Android**: Install **Android Studio** from https://developer.android.com/studio

---

## 2. Initialize Capacitor & Sync Web App

From the project folder (`/Users/isaiah/.gemini/antigravity/scratch/goalpulse`):

```bash
npm install
npm run cap:add:ios
npm run cap:add:android
```

Whenever you edit HTML/CSS/JS later, rebuild and sync with:

```bash
npm run cap:sync
```

---

## 3. Wire Up the iOS Home-Screen Widget (Xcode)

1. Open the iOS project:
   ```bash
   npm run cap:ios
   ```
2. **Enable App Groups** (shares goal data offline between the app and widget):
   - Select the **App** target → **Signing & Capabilities** → click **+ Capability** → add **App Groups** → enable `group.com.ambitiontracker.shared`.
3. **Add the Capacitor Native Bridge Plugin**:
   - Copy `native/ios/AmbitionWidgetBridgePlugin.swift` into `ios/App/App/` in Xcode.
   - Register the plugin in your `AppDelegate` or `MyViewController` (`bridge?.registerPluginInstance(AmbitionWidgetBridgePlugin())`).
4. **Add the Widget Extension Target**:
   - In Xcode: **File → New → Target → Widget Extension** → name it `AmbitionWidgetExtension` (uncheck Live Activity & Configuration App Intent).
   - Enable the **same App Group** (`group.com.ambitiontracker.shared`) on `AmbitionWidgetExtension` → **Signing & Capabilities**.
   - Replace the generated Swift file in `AmbitionWidgetExtension` with `native/ios/AmbitionWidgetExtension/AmbitionWidget.swift`.
5. Plug in your iPhone (or choose an iOS 17+ Simulator) and press **Run (⌘R)**. Long-press your Home Screen → **+** → search **The Ambition Tracker** → add the Medium or Small widget!

---

## 4. Wire Up the Android Home-Screen Widget (Android Studio)

1. Open the Android project:
   ```bash
   npm run cap:android
   ```
2. **Copy the Kotlin & XML files** into `android/app/src/main/`:
   - `native/android/AmbitionWidgetBridgePlugin.kt` → `java/com/ambitiontracker/app/`
   - `native/android/AmbitionWidgetProvider.kt` → `java/com/ambitiontracker/app/`
   - `native/android/res/layout/ambition_widget_layout.xml` → `res/layout/`
   - `native/android/res/xml/ambition_widget_info.xml` → `res/xml/`
   - `native/android/res/drawable/widget_bg_obsidian.xml` → `res/drawable/`
3. **Register the Plugin** in `MainActivity.java` / `MainActivity.kt`:
   ```java
   @Override
   public void onCreate(Bundle savedInstanceState) {
       registerPlugin(AmbitionWidgetBridgePlugin.class);
       super.onCreate(savedInstanceState);
   }
   ```
4. **Register the Widget Receiver** inside `<application>` in `android/app/src/main/AndroidManifest.xml`:
   ```xml
   <receiver
       android:name=".AmbitionWidgetProvider"
       android:exported="true">
       <intent-filter>
           <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
       </intent-filter>
       <meta-data
           android:name="android.appwidget.provider"
           android:resource="@xml/ambition_widget_info" />
   </receiver>
   ```
5. Click **Run** in Android Studio to install on your Android phone or emulator, then long-press the Home Screen → **Widgets** → add **The Ambition Tracker**!
