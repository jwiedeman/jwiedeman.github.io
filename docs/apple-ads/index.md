---
title: Apple Ads
summary: Apple's ad platform, formerly Apple Search Ads, which sells App Store ads by the tap or the install and measures them inside the app through Apple's own attribution systems.
status: proven
checked: 2026-12-22
recheck: 2027-01-26
sources:
  - url: https://ads.apple.com/news
    quotes:
      - 'Apple Search Ads is now Apple Ads.'
      - 'Our ad offerings have grown beyond search.'
      - 'Take over Apple News feeds with premium sponsorships.'
      - 'Ads on Apple Maps are available in the United States and Canada.'
      - "Later this year, you'll be able to design and upload your own creative assets for Today tab and search results ads"
      - 'now available to developers in Albania, Algeria, Iceland, Iraq, Morocco, and South Africa'
  - url: https://ads.apple.com/app-store/help/ad-placements/0081-ad-placement-options
    quotes:
      - 'Today tab ads let you reach people on the front page of the App Store'
      - 'appears prominently at the top of the suggested apps list on the Search tab'
      - 'ads appear at the top of the You Might Also Like list'
      - 'Ads are created using the metadata and assets you already uploaded in App Store Connect'
      - 'Maximize Conversions uses Search Match to prioritize keywords likely to lead to installs'
      - 'Search results placement only'
      - 'Cost-per-tap pricing model'
  - url: https://ads.apple.com/app-store/help/ad-placements/0082-search-results
    quotes:
      - 'your ad can appear either at the top of their search results or further down the page'
      - "you can't select or bid for a particular ad position"
  - url: https://ads.apple.com/app-store/help/attribution/0028-measuring-ad-performance
    quotes:
      - 'two freely available and complementary methods for analyzing ad attribution'
      - 'supports campaign, placement, ad group, and keyword-level attribution'
      - 'The payload returned does not provide information that identifies a user or device.'
      - 'if the ad group does use age or gender settings, an attribution payload of false will be returned'
      - 'AdServices does not engage in tracking as defined under the App Tracking Transparency framework'
      - 'Apple Ads registered with AdAttributionKit on April 10, 2025'
  - url: https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions
    quotes:
      - 'Pay only for installs at a cost you choose.'
      - 'No keywords or audience settings.'
      - 'Up to $10,000 (U.S.) per app, per month'
  - url: https://ads.apple.com/app-store/help/get-started/0052-solve-setup-and-access-issues
    quotes:
      - 'you must have an app for iPhone or iPad currently on the App Store in the available countries and regions'
      - 'whose company is either registered, established, or otherwise located in France'
  - url: https://ads.apple.com/app-store/help/get-started/0004-set-up-an-account
    quotes:
      - 'once you set the time zone and currency for your account, you cannot change them'
      - 'Billing will be based on UTC, rather than the time zone you select.'
  - url: https://ads.apple.com/app-store/help/attribution/0027-mobile-measurement-providers
    quotes:
      - 'Reported as redownloads and included in the reported install count'
      - 'Install based on the first open of the app.'
      - 'measure app downloads and monitor post-install events'
  - url: https://developer.apple.com/tutorials/data/documentation/apple_ads/apple-search-ads-campaign-management-api-5.json
    quotes:
      - 'The Apple Ads Campaign Management API is deprecated and will be sunset on January 26, 2027.'
  - url: https://ads.apple.com/app-store/help/ad-groups/0021-modify-audience-settings
    quotes:
      - '78 percent of App Store iOS 17 and later search volume came from devices with Personalized Ads turned off'
      - 'when you apply age or gender refinements, you automatically exclude customers with Personalized Ads turned Off'
      - 'across all countries and regions serving Apple-delivered advertising in FY24'
  - url: https://ads.apple.com/mls
    quotes:
      - 'High-impact ads and sponsorships seamlessly integrate into coverage and content'
  - url: https://ads.apple.com/f1
    quotes:
      - 'Ads in F1 programming on Apple TV offer a limited number of elite opportunities'
---

Apple Ads sells ads in the App Store, in Apple News and, in the United States and Canada, in Apple Maps. It was called Apple Search Ads until April 2025.[^1] It also sells ads in Major League Soccer[^11] and Formula 1[^12] coverage on Apple TV. This book covers App Store ads, which are what most people mean by the name.

## Where App Store ads appear

There are four placements:[^2]

| Placement | Where |
|---|---|
| Today tab | The App Store's front page |
| Search tab | Top of the suggested apps, before someone types |
| Search results | Among the results for a search. The only placement with keywords |
| Product pages | Top of "You Might Also Like" on other apps' pages |

A search results ad can land at the top or further down the page, and you cannot bid for a position.[^3]

Apple builds the ads from your App Store metadata and custom product pages.[^2] In June 2026 it announced that you would be able to upload your own creative for Today tab and search results ads "later this year".[^1] We found no notice from Apple that this has launched.

In the standard plan, Apple Ads Advanced, all placements are priced per tap. Search results campaigns can also bid automatically toward a target cost per install with **Maximize Conversions**.[^2]

## How measurement works

Apple offers two free methods, and both work through the app, not a website tag:[^4]

- **AdServices attribution API.** Your app gets a token and swaps it for the campaign, placement, ad group and keyword behind the install. See [install](doc:apple-ads/setup/install).
- **AdAttributionKit** (formerly SKAdNetwork). Apple's attribution across ad networks, which Apple Ads joined in April 2025. See [AdAttributionKit](doc:apple-ads/setup/adattributionkit).

The [AdServices record](doc:apple-ads/reference/attribution-record) describes the install and nothing after it. To tie campaigns to purchases or subscriptions, join it to your own data or use a mobile measurement provider, which tracks events after the install.[^8]

## Who it suits

- Developers with an iPhone or iPad app already live in a country Apple Ads serves.[^6] Six countries were added in November 2026, including South Africa and Morocco.[^1]
- Developers who want installs without a tracking prompt. AdServices does not count as tracking under App Tracking Transparency.[^4]
- Small developers: **Apple Ads Basic** charges per install with no keyword work, up to [[fact:apple-ads#basic_budget_cap]].[^5]

## When to use something else

- **Android, web or desktop products.** You need an iPhone or iPad app on the App Store to set up an account for App Store ads.[^6]
- **You need user-level ad data.** AdServices returns nothing that identifies a user or device, and no campaign detail for ad groups that use age or gender settings.[^4]
- **Your plan depends on demographic targeting.** Age and gender settings exclude everyone with Personalized Ads off, and Apple says 78 percent of App Store search volume on iOS 17 and later came from such devices in its 2024 fiscal year.[^10]
- **You are an agency for a French company.** You cannot run its ads on the French App Store. See [France](doc:apple-ads/admin/account-structure#france).[^6]

## What surprises people

- Time zone and currency are fixed when the account is created, and billing runs on UTC whatever you choose.[^7]
- Apple counts redownloads as installs, and counts at download. Measurement providers count first opens, so [the numbers differ](doc:apple-ads/use/attribution).[^8]
- The old Campaign Management API stops on [[fact:apple-ads#cm_api_sunset]].[^9] Integrations must move to the [Apple Ads Platform API](doc:apple-ads/reference/apis).
