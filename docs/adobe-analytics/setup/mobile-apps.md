---
title: Mobile apps
summary: Apps send Analytics data through the Adobe Experience Platform Mobile SDK, either via the Edge Network or directly with trackState and trackAction.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/mobile-device-sdk.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/mobile-sdk/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/comparison.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
  - https://developer.adobe.com/client-sdks/solution/adobe-analytics/
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/assurance/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/lifecycle-dimensions.md
order: 18
---

iOS and Android apps, and apps built with the cross-platform frameworks Adobe supports, use the **Adobe Experience Platform Mobile SDK**. It is configured by a **mobile property** in Tags: the app loads the property's configuration at start-up, so report suites and other settings can change without an app release.

## Two ways to reach Analytics

| | Edge Network extension | Adobe Analytics extension |
|---|---|---|
| Sends | XDM events to a datastream, which forwards to Analytics | Hits straight to Analytics |
| API | `Edge.sendEvent` with an XDM or `data` payload | `MobileCore.trackState` and `MobileCore.trackAction` |
| Unmapped values | Context data `a.x.*` | Context data, as passed |
| Recommended | Yes, by Adobe | For teams that do not want the Edge Network |

With the Analytics extension, a **state** is a screen and counts as a page view; an **action** is an event in the app and does not:

```kotlin
// Android (Kotlin)
MobileCore.trackState("Checkout: Shipping", mapOf("app.section" to "checkout"))
MobileCore.trackAction("Add to cart", mapOf("product.sku" to "SKU-1001"))
```

```swift
// iOS (Swift)
MobileCore.track(state: "Checkout: Shipping", data: ["app.section": "checkout"])
MobileCore.track(action: "Add to cart", data: ["product.sku": "SKU-1001"])
```

These are Adobe's documented calls with placeholder values; they were not run here. The data arrives as context data and must be mapped to props, eVars and events with [processing rules](doc:adobe-analytics/setup/processing-rules). To serialize an event from the app, send the special key `&&events` with a value such as `event1:12341234`, because processing rules cannot serialize events.

## Lifecycle metrics

The **Lifecycle** extension records launches, installs, upgrades, crashes, session length and days since first use. They reach Analytics as context data with Adobe's reserved `a.` prefix and fill built-in lifecycle dimensions and metrics without rules. Do not name your own context data keys starting with `a.`.

## Old SDKs

The version 4 Mobile SDKs (Adobe Mobile Services, configured with an `ADBMobileConfig.json` file) lost support on August 31, 2021. Apps still shipping them may keep sending data, but get no fixes. Adobe publishes end-of-support dates for later SDK versions on its developer site.

## Debugging

Use **Assurance** (formerly Project Griffon) in Data Collection: connect a test device to a session and open the **Adobe Analytics Events** view. With the Edge Network extension, turn on **Analytics Edge View** to see the hit after mapping.
