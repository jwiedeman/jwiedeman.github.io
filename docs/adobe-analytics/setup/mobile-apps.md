---
title: Mobile apps
summary: Apps send Analytics data through the Adobe Experience Platform Mobile SDK, either via the Edge Network or directly with trackState and trackAction.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/mobile-sdk/overview.md
    quotes:
      - 'It is available for Android&trade;, iOS, and various cross-platform development frameworks.'
      - 'If you install this extension, you do not take advantage of XDM or the Edge Network.'
      - 'to register the necessary extensions and load your tag configuration'
      - '<b>Create a mobile property</b>'
      - 'in the mobile tag property and configure the extension to point to your report suite'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
    quotes:
      - 'The standardized and recommended method to implement Adobe Analytics in your mobile app.'
      - 'This implementation method sends data directly to Adobe Analytics.'
      - 'See for support for older versions of Adobe''s mobile SDKs the'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/comparison.md
    quotes:
      - 'Sent to Adobe Experience Platform Edge, which forwards data to Adobe Analytics'
      - 'All unmapped fields are automatically sent as `a.x.*` context data variables.'
      - 'Change the app code where direct API calls are made or make changes in the Data Collection UI'
      - 'Support for Version 4 Mobile SDKs ended on August 31, 2021.'
  - url: https://developer.adobe.com/client-sdks/solution/adobe-analytics/
    quotes:
      - 'trackState reports the view state as the Page Name, and state views are reported as Page View in Analytics.'
      - 'trackAction reports the Action as an event and does not increment your page views in Analytics.'
      - 'Event serialization is not supported by processing rules.'
      - 'ensure that your report suite is timestamp enabled'
      - 'If your report suite is not timestamped enabled, leave the checkbox unselected. If this setting is not configured correctly, data will be lost.'
      - 'To automatically report on the application lifecycle details in Analytics'
  - url: https://developer.adobe.com/client-sdks/edge/edge-network/api-reference/
    quotes:
      - 'Edge.sendEvent(experienceEvent, null);'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
    quotes:
      - 'This prefix is reserved and used by Adobe.'
      - 'you can send data in context data variables. Processing rules then take context data variable values'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/lifecycle-metrics.md
    quotes:
      - 'The number of times the app crashed before it was closed. The crash is reported the next time the app is started.'
      - 'The number of times the app was run for the first time after an upgrade'
      - 'Each launch reports the length of the previous session'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/lifecycle-dimensions.md
    quotes:
      - 'The number of days since the app was first run.'
      - 'Some of these dimensions are populated by methods in the legacy Mobile Services SDK (4.x), which is no longer supported.'
      - 'The Adobe Experience Platform Mobile SDK does not populate them automatically'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/assurance/home.md
    quotes:
      - 'Project Griffon is now known as **Assurance**!'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
    quotes:
      - 'The Analytics Events view in Assurance. If you use the Edge Network or Edge Bridge extension, turn on **[!UICONTROL Analytics Edge View]**.'
order: 18
---

iOS and Android apps, and apps built with the cross-platform frameworks Adobe supports, use the **Adobe Experience Platform Mobile SDK**. You configure it in a **mobile property** in Tags, and the app loads that configuration.[^1] Changes made there do not need new app code; changes to the calls in the app do.[^3]

## Two ways to reach Analytics

| | Edge Network extension | Adobe Analytics extension |
|---|---|---|
| Sends | Events to a datastream, which forwards them to Analytics[^3] | Hits straight to Analytics[^2] |
| API | `Edge.sendEvent`[^5] | `MobileCore.trackState` and `MobileCore.trackAction`[^4] |
| Unmapped values | Context data `a.x.*`[^3] | Context data, as passed |
| Choose it | By default: it is Adobe's recommendation[^2] | If you do not want the Edge Network or XDM[^2][^1] |

With the Analytics extension, a **state** is a screen and counts as a page view. An **action** is an event in the app and does not.[^4]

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

These are Adobe's documented calls with placeholder values; they were not run here. The extra data arrives as context data, so map it to props, eVars and events with [processing rules](doc:adobe-analytics/setup/processing-rules).[^6] Processing rules cannot serialize events. To do that from the app, send the special key `&&events` with a value such as `event1:12341234`.[^4]

The extension can also hold hits while the device is offline and send them later. The report suite must accept timestamps for that. Make the extension's offline setting match the report suite: Adobe warns that data is lost if the two disagree.[^4]

## Lifecycle metrics

With lifecycle collection turned on, the SDK records launches, first launches, upgrades, crashes, session length and days since first use.[^4][^7][^8] They reach Analytics as context data with the prefix `a.`, which Adobe reserves, so do not start your own keys with it.[^6] Crashes and session length are reported by the **next** launch, so the last session of someone who never comes back is missing.[^7]

Some lifecycle dimensions, such as acquisition source and beacons, were filled by methods in the old version 4 SDK. The current SDK does not fill them automatically.[^8]

## Old SDKs

Support for the version 4 Mobile SDKs ended on August 31, 2021.[^3] Adobe lists [end-of-support dates](https://developer.adobe.com/client-sdks/resources/sdks-end-of-support/) for other old versions on its developer site.[^2]

## Debugging

Use **Assurance** (formerly Project Griffon):[^9] connect a test device to a session and open the **Analytics Events** view. With the Edge Network or Edge Bridge extension, turn on **Analytics Edge View**.[^10]
