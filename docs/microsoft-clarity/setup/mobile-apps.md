---
title: Mobile apps
summary: Clarity has SDKs for native Android and iOS, React Native, Flutter, Cordova and Ionic that record screens and taps; they are installed as a separate mobile project.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview
  - https://clarity.microsoft.com/blog/clarity-turns-five/
order: 8
---

The website tag does not work inside native apps. For apps, Clarity offers SDKs, first released in April 2023. They record by capturing the app's drawing commands and rebuilding a video-like replay, rather than reading page structure.

| Framework | Android | iOS |
|---|---|---|
| Native | Yes, including Jetpack Compose | Yes, UIKit; SwiftUI on by default from SDK 3.0.0, with limits |
| React Native | Yes | Yes |
| Flutter (3.32.0 or later) | Yes | Yes |
| Cordova, Ionic | Yes | No |

Microsoft's support matrix lists Android API levels 29 to 37 and iOS 16 to 27. Check the [overview](https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview) for the current range before you build.

## What differs from the web

- **Uploads.** Android buffers data on the device and uploads later, by default only on unmetered networks such as Wi-Fi. The iOS SDK does not buffer, so sessions recorded offline are lost.
- **Delay.** Data can take 30 minutes to 2 hours to appear.
- **Not captured.** Notifications, the navigation bar, the keyboard and iOS keyboard extensions.
- **Masking** has its own settings for apps, and Microsoft documents app-specific data capture rules.
- **Cost to the app.** Microsoft's own tests show about 10 KiB uploaded per second of recording, 1 to 2 ms to start, a 3 to 5% rise in slow frame times, and roughly 400 KB (Android) or 900 KB (iOS) added to the download.

Consent enforcement in Europe applies to websites; Microsoft says no immediate action is needed for apps.
