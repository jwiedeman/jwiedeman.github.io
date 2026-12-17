---
title: Attribution record
summary: Every field the AdServices attribution API returns for an Apple Ads install, with the placement codes and what each conversion and claim type means.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.apple.com/documentation/adservices/aaattribution/attributiontoken()
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
order: 1
---

A tap-through record looks like this. The IDs are Apple's examples.

```json
{
  "attribution": true,
  "orgId": 40669820,
  "campaignId": 542370539,
  "conversionType": "Download",
  "clickDate": "2024-10-08T17:17Z",
  "claimType": "Click",
  "adGroupId": 542317095,
  "countryOrRegion": "US",
  "keywordId": 87675432,
  "adId": 542317136,
  "supplyPlacement": "APPSTORE_SEARCH_RESULTS"
}
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `attribution` | boolean | `true` if the person tapped an Apple Ads ad up to 30 days before downloading, or saw one within 24 hours. `false` if no record matches, or the ad group uses age or gender targeting |
| `orgId` | long | Your Apple Ads account |
| `campaignId` | long | The campaign |
| `adGroupId` | long | The ad group |
| `keywordId` | long | The bid keyword. Missing when the install came through Search Match |
| `adId` | long | The ad within the ad group. iOS 15.2 and later |
| `countryOrRegion` | string | The campaign's storefront country or region |
| `supplyPlacement` | string | Where the ad ran (below) |
| `conversionType` | string | `Download`, `Redownload` or `PreOrder` |
| `claimType` | string | `Click` for a tap, `Impression` for a view without a tap |
| `clickDate` | string | Time of the tap, rounded to the minute. Tap records only |
| `impressionDate` | string | Time of the view. View records only |

When an ad group uses age or gender settings the whole record is `{"attribution": false}`, even for real ad installs. That is a privacy rule, not an error.

## Placements

| `supplyPlacement` | AdAttributionKit campaign ID | Placement |
|---|---|---|
| `APPSTORE_SEARCH_RESULTS` | 10 | Search results |
| `APPSTORE_SEARCH_TAB` | 20 | Search tab |
| `APPSTORE_TODAY_TAB` | 30 | Today tab |
| `APPSTORE_PRODUCT_PAGES` | 40 | "You Might Also Like" on product pages |

The second column is how the same placements appear in [AdAttributionKit](doc:apple-ads/setup/adattributionkit) postbacks, where Apple Ads is the network `com.apple.ads`.

## Conversion types

- **Download** is a first install on this Apple Account.
- **Redownload** is an install after the person deleted the app, on the same or another device. Apple counts both as installs.
- **PreOrder** is a pre-order placed within 30 days of a tap or one day of a view. Pre-order records use longer lookbacks: 90 days for taps and 61 days for views.

A tap wins over a view when both happened.

## Joining to your own data

Look up names for the IDs through the [Apple Ads Platform API](doc:apple-ads/reference/apis) reports. Store the IDs, not names, because campaigns can be renamed.
