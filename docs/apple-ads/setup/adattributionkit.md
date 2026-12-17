---
title: AdAttributionKit and SKAdNetwork
summary: Apple Ads registered with AdAttributionKit (formerly SKAdNetwork) in April 2025, so its installs now appear in the same postbacks as other ad networks, identified as com.apple.ads with one campaign ID per placement.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/app-store/help/attribution/0094-ad-attribution-overview
  - https://ads.apple.com/app-store/help/attribution/0093-adattributionkit-to-measure-performance
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
  - https://ads.apple.com/news
order: 2
---

AdAttributionKit is Apple's attribution system for all ad networks. When a person taps an ad from a registered network and installs the app, the system sends that network a postback after the app is opened. If several registered networks were tapped, the most recent tap wins. It reports no user ID and holds data back when volumes are small.

Until April 10, 2025 Apple Ads was not in it. Developers saw Apple Ads only through AdServices, and other networks could claim installs that an Apple Ads tap had actually driven. Since then Apple Ads takes part on the same terms as other networks.

## What you see

| Value | Meaning |
|---|---|
| Network | `com.apple.ads` |
| Campaign ID 10 | Search results |
| Campaign ID 20 | Search tab |
| Campaign ID 30 | Today tab |
| Campaign ID 40 | Product pages |

Apple Ads takes part through SKAdNetwork versions 1 to 3, for tap-through installs. Apple says it will register with the AdAttributionKit API itself later. Until then, expect only tap-through installs from Apple Ads in postbacks, and none of the features added in later SKAdNetwork or AdAttributionKit versions.

## What to set up

Nothing in Apple Ads. Postbacks go to the ad network, and developers can arrange to receive copies, usually through their mobile measurement provider. Apple's [AdAttributionKit documentation](https://developer.apple.com/documentation/adattributionkit) covers the app side; we have not checked it for this page.

## AdServices or AdAttributionKit?

Use both. They answer different questions.

| | AdServices | AdAttributionKit |
|---|---|---|
| Covers | Apple Ads only | All registered networks |
| Detail | Campaign, ad group, keyword, ad | Campaign ID per placement only |
| Small apps | Full record per install | Data withheld below crowd-anonymity thresholds |
| Knows about other networks | No | Yes; decides the official last tap |

Because AdServices sees only Apple's own ads, it can claim an install that AdAttributionKit gives to another network tapped later. Apple says AdAttributionKit is the official last-click answer among registered networks. Expect the totals to disagree.
