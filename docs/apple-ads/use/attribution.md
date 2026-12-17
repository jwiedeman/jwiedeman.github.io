---
title: Attribution windows and why numbers differ
summary: Apple Ads credits installs up to 30 days after a tap or one day after a view, counts redownloads, and uses App Store download time, which is why its install counts run higher than a mobile measurement provider's.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/app-store/help/attribution/0027-mobile-measurement-providers
  - https://ads.apple.com/app-store/help/reporting/0023-reporting-options-and-definitions
  - https://developer.apple.com/documentation/adservices/aaattribution/attributiontoken()
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
  - https://developer.apple.com/documentation/apple_ads/apple-search-ads-campaign-management-api-5
order: 1
---

| Conversion | After a tap | After a view |
|---|---|---|
| Download or redownload | [[fact:apple-ads#tap_window]] | One day ([[fact:apple-ads#view_window]]) |
| Pre-order placed | 90 days | 61 days |

The windows are fixed. A tap beats a view when both happened. View-through installs have been reported since May 2024; dashboards show tap-through, view-through and total columns side by side. Compare tap-through figures with other networks' click-based numbers, not the totals.

## Why Apple Ads shows more installs than your MMP

| | Apple Ads | Typical mobile measurement provider |
|---|---|---|
| What counts as the install | The App Store download | The first time the app is opened |
| Window | 30 days after a tap, one day after a view | Set in the MMP, from 0 to 30 days |
| Redownloads | Counted as installs | Depends on MMP settings, such as reattribution and inactivity windows |
| Other networks | Ignored | Last click across all networks wins |

A person who downloads and never opens the app is an Apple Ads install and nothing in the MMP. A person who tapped an Apple Ads ad, then a social ad, then installed is an Apple Ads install in Apple's dashboard and a social install in the MMP.

## AdServices and AdAttributionKit disagree too

[AdServices](doc:apple-ads/setup/install) knows only Apple's own ads, so it can claim an install that [AdAttributionKit](doc:apple-ads/setup/adattributionkit) gives to another network tapped later. Apple calls AdAttributionKit the official last click among registered networks. Use AdServices for keyword and ad-group detail, and AdAttributionKit or your MMP for channel totals.

## Small numbers disappear

Search terms with fewer than 10 impressions per day in an ad group are reported as "(Low volume terms)". Ad groups with age or gender targeting return no AdServices record at all. Both are privacy rules; the installs still happen and still appear in campaign totals.
