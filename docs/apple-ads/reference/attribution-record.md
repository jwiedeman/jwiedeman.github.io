---
title: Attribution record
summary: Every field the AdServices attribution API returns for an Apple Ads install, with the placement codes and what each conversion and claim type means.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattribution/attributiontoken().json
    quotes:
      - 'returns if a user clicks an Apple Ads impression up to 30 days before your app download or views it within 24 hours'
      - 'campaigns with age and gender targeting criteria return a value of'
      - 'This ID applies to devices running iOS 15.2 and later.'
      - 'Note, when you enable search match, the API doesn’t return'
      - 'The identifier of the organization that owns the campaign.'
      - 'The country or region for the campaign.'
      - 'The date and time when the user clicks an ad in a corresponding campaign.'
      - 'Represents the date and time when an ad view occurs in a corresponding Apple Ads campaign.'
      - 'If a pre-order was placed within 30 days from the click or 1 day from the view, the lookback window for click-throughs is 90 days. The lookback window for view-throughs is 61 days.'
      - 'tap-through attribution is prioritized over view-through attribution'
      - 'The ad placements for a campaign.'
      - 'Run reports to review detailed campaign metadata in the'
      - 'appearing at the top of the “You Might Also Like” list when users scroll to the bottom'
  - url: https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
    quotes:
      - 'the clickDate is rounded to the minute'
      - 'To ensure user privacy, payloads will not be returned for ad groups that use age or gender settings.'
      - 'Apple Ads is identifiable as "com.apple.ads".'
      - 'Search results = "10"'
      - 'Search tab = "20"'
      - 'Today tab = "30"'
      - 'Product pages = "40"'
  - url: https://ads.apple.com/app-store/help/reporting/0023-reporting-options-and-definitions
    quotes:
      - 'New downloads from users who tapped on your ad and have not previously downloaded your app.'
      - 'then downloads it again on the same device or a different one following an ad tap'
      - 'The total number of new downloads and redownloads from users who tapped on your ad within a 30-day window.'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/changelog.json
    quotes:
      - 'January, 2026'
      - 'field has been added to attribution payloads, indicating the ad placement for an Apple Ads campaign'
order: 1
---

A tap-through record looks like this. The IDs are Apple's examples.[^1]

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

All are documented on Apple's token page:[^1]

| Field | Type | Meaning |
|---|---|---|
| `attribution` | boolean | `true` if the person tapped an Apple Ads ad up to 30 days before downloading, or saw one within 24 hours. `false` if no record matches, or age or gender targeting is in use |
| `orgId` | long | The organization that owns the campaign; the same as your Apple Ads Advanced account |
| `campaignId` | long | The campaign |
| `adGroupId` | long | The ad group |
| `keywordId` | long | The keyword. Not returned when Search Match is on |
| `adId` | long | The ad within the ad group. Devices on iOS 15.2 and later |
| `countryOrRegion` | string | The campaign's country or region |
| `supplyPlacement` | string | Where the ad ran (below) |
| `conversionType` | string | `Download`, `Redownload` or `PreOrder` |
| `claimType` | string | `Click` for a tap, `Impression` for a view without a tap |
| `clickDate` | date and time | When the ad was tapped. Tap records only |
| `impressionDate` | date and time | When the ad was seen. View records only |

`clickDate` is rounded to the minute.[^2] Treat every field except `attribution` as optional when you parse the record: `supplyPlacement`, for instance, only exists since January 2026.[^4]

When an ad group uses age or gender settings, the whole record is `{"attribution": false}` even for a real ad install. That is a privacy rule, not an error.[^2]

## Placements

The second column is how the same placements appear in [AdAttributionKit](doc:apple-ads/setup/adattributionkit) postbacks, where Apple Ads is the network `com.apple.ads`:[^2]

| `supplyPlacement` | AdAttributionKit campaign ID | Placement |
|---|---|---|
| `APPSTORE_SEARCH_RESULTS` | 10 | Search results |
| `APPSTORE_SEARCH_TAB` | 20 | Search tab |
| `APPSTORE_TODAY_TAB` | 30 | Today tab |
| `APPSTORE_PRODUCT_PAGES` | 40 | "You Might Also Like" on product pages |

## Conversion types

- **Download** is an install by someone who has not downloaded the app before.[^3]
- **Redownload** is an install after the person deleted the app, on the same device or another. Apple counts both as installs.[^3]
- **PreOrder** is a pre-order placed within 30 days of a tap or one day of a view. These records then stay attributable for longer: 90 days from the tap or 61 days from the view.[^1]

A tap wins over a view when both happened.[^1]

## Join it to your own data

Look up names for the IDs in the [Apple Ads Platform API](doc:apple-ads/reference/apis) reports.[^1] Store the IDs, not the names, because campaigns can be renamed.
