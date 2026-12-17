---
title: Privacy, consent and data retention
summary: Apple Ads attribution needs no tracking permission and returns no user or device ID; Apple keeps AdServices attribution data for up to 21 days and withholds records for age- or gender-targeted ad groups.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/app-store/help/attribution/0094-ad-attribution-overview
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
  - https://ads.apple.com/app-store/help/attribution/0093-adattributionkit-to-measure-performance
  - https://ads.apple.com/app-store/help/reporting/0023-reporting-options-and-definitions
  - https://developer.apple.com/documentation/adservices/aaattribution/attributiontoken()
order: 3
---

## No tracking prompt needed

Apple treats both of its attribution routes as outside App Tracking Transparency. You do not have to ask for tracking permission before calling AdServices, and AdServices does not belong in the tracking domains of your privacy manifest. Whether you must mention the data in your own privacy policy or App Store privacy label depends on what you do with it afterwards; Apple's ad pages do not settle that.

## What Apple holds back

| Rule | Effect |
|---|---|
| No user or device ID in an AdServices record | You cannot link an install to an Apple Ads user, only to your own install ID |
| Tap time rounded to the minute | No exact timestamp joins |
| Ad groups using age or gender settings | Every record returns `"attribution": false` |
| Fewer than 10 impressions per day for a search term in an ad group | Shown in reports as "(Low volume terms)" |
| AdAttributionKit crowd anonymity | Postbacks carry less detail when an app has few installs, and arrive after a delay |

If you need keyword-level attribution in your own data, do not use age or gender settings on those ad groups.

## How long data is kept

| Data | Kept |
|---|---|
| AdServices attribution data on Apple's side | Up to [[fact:apple-ads#adservices_retention]] |
| Attribution token | Valid for [[fact:apple-ads#token_ttl]] |

Request the record on first launch and store it yourself. After the token expires, or after Apple's retention period, the install cannot be attributed again. Apple's help pages do not state how long campaign reports are kept in the dashboard.

## Data you send Apple

Apple Ads takes nothing from your app or site beyond the token you choose to exchange. Apple's App Store ad documentation describes no conversion upload, audience upload or hashed user-data matching, so there is no consent signal to configure on the Apple Ads side.
