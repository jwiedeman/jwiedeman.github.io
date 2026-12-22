---
title: AdAttributionKit and SKAdNetwork
summary: Since April 2025 Apple Ads installs appear in the same AdAttributionKit (formerly SKAdNetwork) postbacks as other ad networks, as com.apple.ads with one campaign ID per placement.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.apple.com/app-store/help/attribution/0093-adattributionkit-to-measure-performance
    quotes:
      - 'After the user opens the app, attribution data is sent.'
      - 'the attributed click-through conversion will be assigned to the ad most recently clicked by the user'
      - 'AdAttributionKit can only attribute a conversion amongst ad networks who are integrated'
      - 'crowd anonymity sends less data in the postback when there are fewer conversions'
      - 'a time delay between the conversion event (for example, the app being opened) and the actual postback'
      - 'AdAttributionKit will attribute the conversion based on its last known ad network interaction'
  - url: https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
    quotes:
      - 'Apple Ads registered with AdAttributionKit on April 10, 2025'
      - 'The same attribution logic applies to Apple Ads as is used for every other AdAttributionKit-registered ad platform.'
      - 'Apple Ads is currently registered with SKAdNetwork versions 1.0, 2.0, and 3.0 for click-through attribution. Apple Ads will register at a later date with the AdAttributionKit API.'
      - 'Apple Ads is identifiable as "com.apple.ads".'
      - 'Search results = "10"'
      - 'Search tab = "20"'
      - 'Today tab = "30"'
      - 'Product pages = "40"'
      - 'so both the third-party network and AdServices could claim the conversion in that instance'
      - 'AdAttributionKit provides the official last-click amongst registered ad platforms.'
      - 'supports campaign, placement, ad group, and keyword-level attribution'
      - 'AdServices sends attribution information to the advertiser when a user opens the advertised app'
      - 'smaller developers who may receive limited information back from AdAttributionKit due to its crowd anonymity thresholds'
  - url: https://developer.apple.com/tutorials/data/documentation/storekit/configuring-an-advertised-app.json
    quotes:
      - 'the app needs to call one of the methods that update conversion values when the app first launches'
      - 'updatePostbackConversionValue(_:completionHandler:)'
      - 'To opt in to receive copies of winning install-validation postbacks for your advertised app'
      - 'https://example.com/.well-known/skadnetwork/report-attribution/'
      - 'The system uses the registrable part of the domain name you provide in the key, and ignores any subdomains.'
      - 'NSAdvertisingAttributionReportEndpoint'
  - url: https://developer.apple.com/tutorials/data/documentation/storekit/skadnetwork-release-notes.json
    quotes:
      - 'Developers of advertised apps are eligible to receive copies of winning postbacks, versions 2 and later'
      - 'The device is running iOS 15 or later.'
  - url: https://developer.apple.com/tutorials/data/documentation/adattributionkit/adattributionkit-skadnetwork-interoperability.json
    quotes:
      - 'If your framework is integrated with both AdAttributionKit and SKAdNetwork, call APIs from both.'
      - 'SKAdNetwork bridges the conversion values between the two frameworks by mirroring the call into AdAttributionKit'
      - 'are frameworks that enable ad attribution and user engagement measurement for conversions'
  - url: https://ads.apple.com/app-store/help/attribution/0094-ad-attribution-overview
    quotes:
      - 'SKAdNetwork is now called AdAttributionKit.'
  - url: https://developer.apple.com/tutorials/data/documentation/storekit/skadnetwork/updatepostbackconversionvalue(_:completionhandler:).json
    quotes:
      - 'For ad impressions signed with SKAdNetwork 3 or earlier, you need to increase the'
      - 'Apps may call this method repeatedly before a rolling 24-hour timer expires.'
      - 'The device sends the postback to the ad network’s URL within 0 to 24 hours after the timer expires.'
      - '"introducedAt":"15.4","name":"iOS"'
order: 2
---

AdAttributionKit is Apple's attribution system for any ad network that registers. Apple's ads help pages call it the new name for SKAdNetwork,[^6] but in code they are still two frameworks,[^5] and Apple Ads uses the SKAdNetwork side.[^2]

When someone taps an ad from a registered network, installs the app and opens it, the system sends a postback. If they tapped ads from several registered networks, the most recent tap wins.[^1]

Until April 10, 2025 Apple Ads was not registered.[^2] The system credits the last ad it knows about,[^1] so another network could be credited with an install that an Apple Ads tap had driven. Apple Ads now takes part under the same rules as everyone else.[^2]

## What you see

Apple Ads is registered through SKAdNetwork versions 1.0, 2.0 and 3.0, for tap-through installs only. Its values are:[^2]

| Value | Meaning |
|---|---|
| Network | `com.apple.ads` |
| Campaign ID 10 | Search results |
| Campaign ID 20 | Search tab |
| Campaign ID 30 | Today tab |
| Campaign ID 40 | Product pages |

Apple says it will register with the newer AdAttributionKit API at a later date.[^2] Until then, do not expect view-through installs or features from later versions in Apple Ads postbacks.

## What to set up

The work is in the app:

1. Call one of the SKAdNetwork methods that update the conversion value, such as `updatePostbackConversionValue(_:completionHandler:)`, on first launch. This is what registers the attribution.[^3] This one needs iOS 15.4. For Apple Ads the value can only go up: with SKAdNetwork 3 and earlier, each call must send a higher number than the last.[^7] Apple copies these calls into AdAttributionKit, but still says to call both sets of methods if you are integrated with both.[^5]
2. To get your own copy of winning postbacks, add `NSAdvertisingAttributionReportEndpoint` to `Info.plist` with a URL on your domain, such as `https://example.com`. The system posts to `/.well-known/skadnetwork/report-attribution/` on the registrable domain and ignores any subdomain.[^3]

Copies are sent only for SKAdNetwork versions 2 and later, from devices on iOS 15 or later.[^4] If a mobile measurement provider's SDK already makes the conversion value call, do not add a second one that fights with it.

## AdServices or AdAttributionKit?

Use both. They answer different questions.

| | AdServices | AdAttributionKit |
|---|---|---|
| Covers | Apple Ads only | All registered networks[^1] |
| Apple Ads detail | Campaign, ad group, keyword, placement[^2] | Placement only |
| Small apps | Apple singles it out as useful for them[^2] | Less data in the postback when conversions are few[^1] |
| Timing | On request, once the app is opened[^2] | 24 to 48 hours after the last conversion value update[^7] |
| Knows about other networks | No | Yes, and Apple calls it the official last click[^2] |

Because AdServices sees only Apple's own ads, it and another network can both claim the same install.[^2] Expect the totals to disagree.
