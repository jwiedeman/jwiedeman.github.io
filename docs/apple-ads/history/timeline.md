---
title: Timeline
summary: Apple Search Ads launched in the App Store in October 2016, split into Basic and Advanced in 2017, became Apple Ads in 2025, and reached Apple Maps in 2026.
status: proven
checked: 2026-12-22
recheck: 2027-01-26
sources:
  - url: https://www.macrumors.com/2016/09/28/app-store-search-ads-now-live/
    quotes:
      - 'Back in June, Apple announced some major changes to the App Store, including the addition of ads to App Store search results.'
      - 'Ads from developers will be displayed starting on October 5.'
  - url: https://techcrunch.com/2017/12/05/apple-introduces-a-new-pay-per-install-ad-product-called-search-ads-basic/
    quotes:
      - 'which is now being renamed to Search Ads Advanced'
      - 'Search Ads Basic limits budgets to $5,000 per month'
      - 'Initially launched in the U.S.'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices.json
    quotes:
      - '"introducedAt":"14.3","name":"iOS"'
  - url: https://developer.apple.com/tutorials/data/documentation/iad.json
    quotes:
      - 'After February 7, 2023, all requests made to the Apple Search Ads iAd Attribution API will return with a value of'
      - 'is a legacy framework for attributing app data that originates from Apple Search Ads campaigns'
  - url: https://ads.apple.com/news
    quotes:
      - 'Now you can promote your app on the App Store Search tab at the top of the suggested apps list.'
      - 'Today tab and product page ad placements'
      - 'View-through metrics are available on Apple Search Ads dashboards.'
      - 'Apple Search Ads is now Apple Ads.'
      - "Early next year, we'll begin running additional ads in search results"
      - 'The new Maximize Conversions option combines Search Match with an intelligent auto-bidder'
      - 'Insights lets you explore data across your entire account'
      - 'Now route customers to your business with ads on Apple Maps.'
      - "Later this year, you'll be able to design and upload your own creative assets"
      - 'Apple Ads is now available to advertisers in six additional countries.'
  - url: https://ads.apple.com/app-store/help/attribution/0094-ad-attribution-overview
    quotes:
      - 'on April 10, 2025, Apple Ads registered with AdAttributionKit (beginning with SKAdNetwork versions 1-3)'
      - 'AdAttributionKit (formerly referred to as SKAdNetwork)'
  - url: https://developer.apple.com/tutorials/data/documentation/apple_ads/apple-search-ads-campaign-management-api-5.json
    quotes:
      - 'The Apple Ads Campaign Management API is deprecated and will be sunset on January 26, 2027.'
      - 'Released in May, 2024.'
      - 'View-through reporting metrics provide details on Apple Search Ads campaign performance.'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/changelog.json
    quotes:
      - 'Introduced view-through attribution on March 27, 2025.'
      - 'Introduced attribution support for pre-order app campaigns.'
      - 'field has been added to attribution payloads, indicating the ad placement for an Apple Ads campaign'
      - 'for campaigns using age or gender targeting'
  - url: https://ads.apple.com/app-store/help/bids-and-budget/0016-manage-budgets
    quotes:
      - 'All campaigns that used lifetime budget were paused in June 2026.'
      - 'were switched to use daily budget only'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/changelog-apple-ads-platform-api.json
    quotes:
      - 'Released in August, 2026'
      - 'Initial release of the Apple Ads Platform API'
      - 'Released in December, 2026'
  - url: https://www.macrumors.com/2020/12/14/apple-releases-ios-14-3/
    quotes:
      - 'Monday December 14, 2020 10:00 am PST by Juli Clover Apple today released iOS and iPadOS 14.3'
order: 1
---

| Date | Event |
|---|---|
| June 2016 | Apple announces ads in App Store search results[^1] |
| October 5, 2016 | The first Search Ads appear,[^1] in the United States only[^2] |
| December 5, 2017 | Search Ads Basic launches, charging per install with a $5,000 monthly limit. The original product becomes Search Ads Advanced[^2] |
| December 14, 2020 | iOS 14.3[^11] brings the AdServices framework,[^3] which later replaces the iAd attribution call[^4] |
| May 4, 2021 | Search tab ads[^5] |
| September 27, 2022 | Today tab and product page ads announced[^5] |
| February 7, 2023 | The iAd Attribution API stops returning Apple Search Ads data[^4] |
| May 2024 | View-through installs arrive in Campaign Management API 5,[^7] and in the dashboards on July 16[^5] |
| March 27, 2025 | AdServices starts returning view-through records[^8] |
| April 10, 2025 | Registration with AdAttributionKit, through SKAdNetwork versions 1 to 3[^6] |
| April 14, 2025 | Apple Search Ads is renamed Apple Ads[^5] |
| October 2025 | AdServices adds pre-order records[^8] |
| December 17, 2025 | More ad positions in search results announced for early 2026[^5] |
| January 2026 | AdServices records name the placement[^8] |
| February 25, 2026 | Maximize Conversions, automated bidding for search results campaigns[^5] |
| March 17, 2026 | Insights analytics[^5] |
| June 2026 | Campaigns with only a lifetime budget are paused; those that also had a daily budget keep running on it.[^9] Apple announces uploaded creative for Today tab and search results ads, due "later this year"[^5] |
| August 2026 | Ads on Apple Maps launch on August 21.[^5] The Apple Ads Platform API is released[^10] |
| September 2026 | AdServices changelog: campaigns using age or gender targeting return `false`[^8] |
| November 12, 2026 | Six more countries, among them South Africa and Morocco[^5] |
| December 2026 | Platform API 1.1 adds a [low-volume search term report](doc:apple-ads/use/attribution#detail-that-never-arrives)[^10] |
| January 26, 2027 | Scheduled end of the Campaign Management API[^7] |

Two older names still turn up in code and articles: **iAd**, the framework that carried the attribution API before AdServices,[^4] and **SKAdNetwork**, now AdAttributionKit.[^6]
