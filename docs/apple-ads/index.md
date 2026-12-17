---
title: Apple Ads
summary: Apple's ad platform, formerly Apple Search Ads, which sells App Store ads paid per tap and measures installs on the device through Apple's own attribution APIs rather than a tracking pixel.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/news
  - https://ads.apple.com/app-store/help/ad-placements/0081-ad-placement-options
  - https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions
  - https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
  - https://ads.apple.com/app-store/help/get-started/0052-solve-setup-and-access-issues
  - https://developer.apple.com/documentation/adservices
---

Apple Ads sells ads in the App Store, and since 2026 in Apple Maps and Apple News too. It was called Apple Search Ads until April 2025. This book covers App Store ads, which are what most people mean by the name.

## Where App Store ads appear

| Placement | Where |
|---|---|
| Today tab | The App Store's front page |
| Search tab | Top of the suggested apps before someone types |
| Search results | Above results for a search. The only placement with keywords |
| Product pages | Top of "You Might Also Like" on other apps' pages |

Apple builds the ads from your App Store metadata and custom product pages; you do not upload banners. All placements are paid per tap. Search results campaigns can also bid automatically toward a target cost per install with **Maximize Conversions**.

## How measurement works

There is no pixel and no SDK to install from Apple Ads itself. The App Store knows who tapped an ad and who downloaded, so Apple does the matching:

- **AdServices attribution API.** Your app asks the system for a token on first launch and swaps it for a record of the campaign, ad group, keyword and placement that led to the install. See [install](doc:apple-ads/setup/install).
- **AdAttributionKit** (formerly SKAdNetwork). Apple's cross-network attribution, which Apple Ads joined in April 2025 so its installs can be compared with other networks. See [AdAttributionKit](doc:apple-ads/setup/adattributionkit).

What happens after the install, such as purchases and subscriptions, is not reported by Apple Ads. You join the AdServices record to your own in-app data, or let a mobile measurement provider do it.

## Who it suits

- iPhone and iPad apps on the App Store, in the countries Apple Ads serves. You need an app already live there.
- Developers who want installs from people already searching the App Store, without tracking consent.
- Small developers: **Apple Ads Basic** charges per install with no keyword work, up to [[fact:apple-ads#basic_budget_cap]].

## When to use something else

- **Android, web or desktop products.** Apple Ads promotes only App Store apps (and, separately, businesses on Maps and content in News).
- **You need per-user ad data.** AdServices returns no user or device ID, and nothing at all for ad groups that use age or gender targeting.
- **Agencies buying for French advertisers.** Under the Sapin law only the advertiser who owns both the app and the Apple Ads account can run App Store ads in France.

## What surprises people

- Time zone and currency are fixed when the account is created. Billing runs on UTC whatever you choose.
- Apple counts redownloads as installs. Most attribution tools count only first opens, so Apple's numbers run higher.
- The old Campaign Management API stops on [[fact:apple-ads#cm_api_sunset]]. Integrations must move to the Apple Ads Platform API; see [APIs](doc:apple-ads/reference/apis).
