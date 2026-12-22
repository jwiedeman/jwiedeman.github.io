---
title: Attribution windows and why numbers differ
summary: Apple Ads credits installs up to 30 days after a tap or one day after a view, counts redownloads, and counts at download rather than first open, so its installs do not match a mobile measurement provider's.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.apple.com/app-store/help/attribution/0027-mobile-measurement-providers
    quotes:
      - 'Apple Ads Downloads and Redownloads: 30 days from a tap on an ad or one day from a view of an ad.'
      - 'Apple Ads Pre-orders Placed: 90 days from a tap on an ad or 61 days from a view of an ad.'
      - 'App Store verified install (download) following a tap or a view of an ad'
      - 'Install based on the first open of the app.'
      - 'MMP: 0 to 30 days from a tap or view of an ad.'
      - 'Reported as redownloads and included in the reported install count'
      - 'Certain MMPs may have settings you can manually adjust for attributing redownloads'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattribution/attributiontoken().json
    quotes:
      - 'If a pre-order was placed within 30 days from the click or 1 day from the view, the lookback window for click-throughs is 90 days. The lookback window for view-throughs is 61 days.'
      - 'tap-through attribution is prioritized over view-through attribution'
  - url: https://ads.apple.com/app-store/help/reporting/0023-reporting-options-and-definitions
    quotes:
      - 'within a 30-day window of the ad tap, and within 60 days of the app download'
      - 'The total number of tap-through and view-through new downloads and redownloads from an ad within the reporting period.'
      - "is used when a search term doesn't meet Apple's privacy threshold of 10 impressions per day and ad group"
      - 'total campaign spend divided by total installs resulting from a view or a tap on your ad'
  - url: https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
    quotes:
      - "does not have information about whether or not a user viewed or clicked on an ad outside of the App Store"
      - 'so both the third-party network and AdServices could claim the conversion in that instance'
      - 'AdAttributionKit provides the official last-click amongst registered ad platforms.'
      - 'if the ad group does use age or gender settings, an attribution payload of false will be returned'
      - 'for click-through attribution'
  - url: https://ads.apple.com/app-store/help/ad-groups/0017-understand-and-create-ad-groups
    quotes:
      - 'the time zone you set when you created your Apple Ads account will define the start and end times for all of your ad groups and reporting metrics'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/insights-endpoints.json
    quotes:
      - 'aggregates search terms across the entire app and storefront, rather than per ad group, to expose significantly more search terms'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/changelog-apple-ads-platform-api.json
    quotes:
      - 'Released in December, 2026'
      - 'which returns weekly search term reports with spend, impressions, and tap and install metrics'
order: 1
---

Apple's windows are:[^1]

| Conversion | After a tap | After a view |
|---|---|---|
| Download or redownload | [[fact:apple-ads#tap_window]] | One day ([[fact:apple-ads#view_window]]) |
| Pre-order | 90 days | 61 days |

The pre-order figures are easy to misread. The person must place the pre-order within 30 days of the tap or one day of the view.[^2] The longer windows leave up to 60 more days for the app to come out and download.[^3]

A tap beats a view when both happened.[^2] Reports show tap-through, view-through and total installs as separate metrics. "Installs (Total)" and "Average CPA (Total)" include people who only saw the ad.[^3] Compare the tap-through figures with another network's click-based numbers, not the totals.

## Why Apple Ads and your MMP disagree

Apple's own comparison with mobile measurement providers (MMPs):[^1]

| | Apple Ads | MMP |
|---|---|---|
| What counts as the install | The App Store download | The first time the app is opened |
| Window | 30 days after a tap, one day after a view | 0 to 30 days |
| Redownloads | Counted as installs | Depends on the MMP's settings |

A person who downloads and never opens the app is an install in Apple Ads and nothing in the MMP. A person who deletes the app and gets it back through an ad is an install in Apple Ads and may be nothing new in the MMP. Both push Apple's count higher.

Other networks matter too. AdServices knows nothing about ads outside the App Store.[^4] Someone who taps an Apple ad, then a social ad, then installs can be credited to Apple by Apple and to the social network by your MMP.

Before you compare, use the same days. Apple Ads reports run on the time zone chosen when the account was created.[^5]

## AdServices and AdAttributionKit disagree too

[AdServices](doc:apple-ads/setup/install) can claim an install that [AdAttributionKit](doc:apple-ads/setup/adattributionkit) gives to another network. Apple calls AdAttributionKit the official last click among registered networks, and Apple Ads takes part in it for taps only.[^4] Use AdServices for keyword and ad group detail, and AdAttributionKit or your MMP for channel totals.

## Detail that never arrives

Search terms under 10 impressions a day in an ad group are grouped as "(Low volume terms)" in campaign reports.[^3] Since December 2026 the [Platform API](doc:apple-ads/reference/apis) has a weekly low-volume report[^7] that counts by app and storefront instead of by ad group, so it names many more of them.[^6]

Ad groups with age or gender settings return `false` from AdServices,[^4] so your own database will show fewer Apple Ads installs than the dashboard. That goes away if you remove those settings.
