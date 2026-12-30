# GoalPulse Mobile Widgets (iOS & Android)

GoalPulse supports both **instant mobile web widgets** (no app store or build tools required) and **native home-screen widgets** for iOS and Android.

## 1. Instant Phone Widget (PWA — iOS & Android)
1. Serve or host the `goalpulse` directory over HTTPS (or `localhost` during development).
2. Open `widget.html` on your phone browser.
   - **iPhone (Safari):** Tap **Share** → **Add to Home Screen**.
   - **Android (Chrome):** Tap **⋮** → **Add to Home screen** / **Install app**.
3. Swipe left/right or tap the arrows to cycle through your goals and tap your custom increment buttons directly. Progress syncs automatically with `index.html` via `localStorage`.

## 2. Native iOS Widget (`ios/GoalPulseWidget.swift`)
- Requires **iOS 17+** (uses interactive `AppIntent` buttons for cycling goals and logging increments directly on the Home Screen).
- Add `GoalPulseWidget.swift` to a **Widget Extension** target in Xcode and enable the App Group `group.com.goalpulse.shared` on both your app (e.g. Capacitor wrapper) and the widget extension.

## 3. Native Android Widget (`android/GoalPulseWidget.kt`)
- Built with **Jetpack Glance (`androidx.glance:glance-appwidget`)**.
- Add `GoalPulseWidget.kt` to your Android app module, register `GoalPulseWidgetReceiver` in `AndroidManifest.xml`, and include `androidx.glance:glance-appwidget` in `build.gradle`.
