---
title: Mobile apps
summary: Clarity has SDKs for native Android and iOS, React Native, Flutter, Cordova and Ionic that record screens and taps; they are installed as a separate mobile project.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview
    quotes:
      - "reconstruct user sessions by capturing low-level drawing commands to create a walkthrough-style video"
      - "Requires Android API level 29 to 37"
      - "Requires iOS version 16 to 27"
      - "Jetpack Compose is fully supported in clarity-compose."
      - "SwiftUI support is enabled by default starting from version 3.0.0 with some limitations."
      - "UIKit views are fully supported."
      - "Requires Flutter version starting from 3.32.0."
      - "React Native ✓ ✓ Cordova ✓ ✗ Ionic ✓ ✗"
      - "Captured data buffers on the mobile device storage and is periodically uploaded"
      - "the iOS SDK currently doesn't support buffering on device storage. So, offline sessions aren't uploaded to Clarity's servers."
      - "The default configuration for Clarity is to send data over an unmetered network."
      - "The data might take 30 minutes to 2 hours to show up on the dashboard."
      - "Notifications, navigation bars, and the keyboard are external components of the app and aren't captured."
      - "around 10 KiB (per second of recording)"
      - "Clarity initialization time 1-2 ms"
      - "Percentage of increase in frame time at P95 3-5%"
      - "increases APK download size by around 400 KB, Clarity iOS SDK increases IPA download size by around 900 KB, and Clarity Flutter SDK increases Android APK download size by around 800 KB"
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/sdk-getting-started
    quotes:
      - "Go to the Mobile tab. Enter the Name and App details. Select Add new project once done."
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/flutter-sdk
    quotes:
      - "Uploading session data while the user is offline is currently not supported on the Flutter SDK."
      - "The adsStorage value is only applied on Android."
      - "bool Clarity.consent(bool adsStorage, bool analyticsStorage)"
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/sdk-data-capture-rules
    quotes:
      - "You can find the data capture rules in Settings -> Setup"
      - "Once the limit is reached, Clarity stops capturing session recordings but still captures analytics data."
      - "Android devices with less than 4 GB of memory and iOS devices with less than 3 GB of memory"
      - "By default, Clarity records all screens unless specified otherwise."
      - "Currently, these rules are not supported in the Flutter SDK."
      - "3.0.0 for Android 3.0.0 for iOS 4.0.0 for React Native"
      - "The maximum daily Wi-Fi or cellular data limit per device for uploading session recordings."
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/clarity-sdk-masking
    quotes:
      - "By default, the masking mode is set to Balanced."
      - "Ensure that the MainActivity class isn't obfuscated. Otherwise, the rule has no effect."
      - "Screen-level masking rules aren't supported."
      - "Use the testID view property to set the IDs for masking."
      - "using the specific view instances or using a CSS-selectors-like syntax"
      - "The masking rules apply to web elements inside the Cordova/Ionic web views."
      - "These rules are also applied to web views in native and React Native applications."
      - "To mask/unmask an element, use the masking widgets: ClarityMask or ClarityUnmask."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management
    quotes:
      - "No immediate action is required for mobile apps."
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/android-sdk
    quotes:
      - "consent(Boolean adsStorage, Boolean analyticsStorage)"
      - "You're responsible for obtaining the user's consent through a banner or another in-app experience."
  - url: https://learn.microsoft.com/en-us/clarity/mobile-sdk/ios-sdk
    quotes:
      - "static func consent(analyticsStorage: Bool) -> Bool"
order: 8
---

Apps are recorded by an SDK that captures the app's drawing commands and rebuilds a video-like replay, instead of reading page structure as the website tag does.[^1] Create a separate project for the app: **New project**, then the **Mobile** tab.[^2]

| Framework[^1] | Android | iOS |
|---|---|---|
| Native | Yes, including Jetpack Compose | Yes, UIKit; SwiftUI on by default from SDK 3.0.0, with limits |
| React Native | Yes | Yes |
| Flutter (3.32.0 or later) | Yes | Yes |
| Cordova, Ionic | Yes | No |

The SDKs work on Android API levels 29 to 37 and iOS 16 to 27.[^1] A newer release may need an SDK update, so check the [overview](https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview) before users upgrade.

## What gets lost

- **Offline sessions.** Android stores data on the device and uploads it later. The iOS SDK does not, so offline sessions are lost there,[^1] and in Flutter apps too.[^3]
- **Sessions on mobile data.** By default the SDK uploads only on unmetered networks.[^1] A user who is never on Wi-Fi is not in your recordings unless you change this.
- **System parts of the screen.** Notifications, navigation bars and the keyboard are not captured.[^1]

Data takes 30 minutes to 2 hours to appear.[^1]

## Choose what to capture

**Settings → Setup** holds the data capture rules: which networks to use, a daily upload limit per device, which screens and web view addresses to include, and whether to skip recordings on low-end devices (under 4 GB of memory on Android, 3 GB on iOS). All screens are recorded unless you say otherwise. The rules need SDK 3.0.0 on Android and iOS or 4.0.0 on React Native, and the Flutter SDK ignores them.[^4]

## Masking

Apps have the same three modes as the web, with **Balanced** as the default. Rules for single elements depend on the framework:[^5]

- **Native.** You can mask by view, ID, class or screen. A rule that names a class or screen does nothing if your build obfuscates that class.
- **React Native.** Mask by `testID`. Screen-level rules are not supported.
- **Flutter.** Wrap widgets in `ClarityMask` or `ClarityUnmask`.
- **Cordova and Ionic.** Use CSS selectors, as on a website. They also cover web views inside native and React Native apps.

## Consent

Microsoft says its European consent enforcement requires no immediate action for apps.[^6] That describes Clarity's behavior, not your legal duty. The SDKs do have a consent call, and collecting the choice is up to you. On Android it takes ad and analytics storage separately.[^7] On iOS it takes analytics only,[^8] and Flutter ignores the ad value on iOS.[^3]

## Cost to the app

In Microsoft's own tests:[^1]

| Measure | Result |
|---|---|
| Upload | About 10 KiB per second of recording |
| Start-up | 1 to 2 ms |
| Frame time at the 95th percentile | 3 to 5% longer |
| Download size | About 400 KB on Android, 900 KB on iOS, 800 KB on Android with Flutter |
