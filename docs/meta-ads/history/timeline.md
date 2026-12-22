---
title: Timeline
summary: Facebook Ads launched in 2007; the Facebook pixel arrived in 2015, the Conversions API got its name in 2020, and the company took the Meta name in 2021.
status: proven
checked: 2026-12-22
sources:
  - url: https://about.fb.com/news/2007/11/facebook-unveils-facebook-ads/
    quotes:
      - "Facebook Social Advertising Event, Nov. 6, 2007"
      - "Today, Facebook Ads launched with three parts: a way for businesses to build pages on Facebook to connect with their audiences"
  - url: https://developers.facebook.com/ads/blog/post/2015/10/14/announcing-facebook-pixel/
    quotes:
      - "combining the functionality of the Conversion Tracking pixels and Custom Audience pixels into a single pixel"
      - "October 14, 2015"
  - url: https://developers.facebook.com/docs/meta-pixel/support/pixel-migration
    quotes:
      - "We deprecated the Conversion Tracking Pixel in February, 2017, and it is no longer available for use."
  - url: https://raw.githubusercontent.com/facebook/facebook-nodejs-business-sdk/main/CHANGELOG.md
    quotes:
      - "Added support for data processing options in Serverside API."
      - "Conversions API(formerly Serverside API)"
      - "Graph API call upgrade to [v8.0]"
  - url: https://developers.facebook.com/docs/graph-api/changelog/version8.0
    quotes:
      - "**Released** August 4, 2020"
  - url: https://www.adviso.ca/en/blog/evolution-aggregated-measurement-meta
    quotes:
      - "Meta has introduced new requirements for Aggregated Event Management, specifically domain verification"
      - "the configuration and prioritization of eight events for a domain"
      - "On May 15, Meta announced changes involving web conversions using its pixel"
      - "July 4, 2023"
  - url: https://developers.facebook.com/docs/graph-api/changelog/non-versioned-changes/jan-19-2021
    quotes:
      - "we will use 7d_click and 1d_view by default"
      - "The following changes will go into effect when Apple enforces their AppTrackingTransparency prompt requirement."
  - url: https://about.fb.com/news/2021/10/facebook-company-is-now-meta/
    quotes:
      - "introduced Meta, which brings together our apps and technologies under one new company brand"
      - "October 28, 2021"
  - url: https://marketingbrew.com/stories/2024/12/09/meta-plans-crackdown-on-health-related-user-data
    quotes:
      - "The new policy is scheduled to go into effect in January"
      - "December 9, 2024"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
    quotes:
      - "Beginning September 2, 2025, we will start to roll out more proactive restrictions on custom conversions"
  - url: https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/
    quotes:
      - "On January 12, 2026, we will deprecate certain attribution windows"
      - "7-day view (7d_view) and 28-day view (28d_view) attribution windows will no longer be returned"
  - url: https://developers.facebook.com/docs/graph-api/changelog/
    quotes:
      - "| November 4, 2026 | TBD |"
  - url: https://developers.facebook.com/documentation/meta-pixel/support/meta-ads-data-advisor
    quotes:
      - "Meta Ads Data Advisor (formerly Meta Pixel Helper)"
  - url: https://ppc.land/meta-rewrites-click-attribution-rules-finally-aligning-with-google-analytics/
    quotes:
      - "published on March 3, 2026"
      - "to exclusively include link clicks."
      - "Meta is renaming engaged-view attribution to engage-through attribution."
  - url: https://sociallyin.com/blog/meta-attribution-changes/
    quotes:
      - "starting 5 November 2026, click results would report website and in-store conversions only after link clicks"
      - "From 12 January 2026, the Ads Insights API stopped returning 7-day and 28-day view attribution windows"
order: 1
---

| Date | Event |
|---|---|
| November 6, 2007 | Facebook Ads launches in New York with business Pages, Social Ads and audience insights[^1] |
| October 14, 2015 | The Facebook pixel is announced. It combines the separate conversion tracking pixel and Custom Audience pixel[^2] |
| February 2017 | The old conversion tracking pixel is deprecated[^3] |
| Around August 2020 | The Server-Side API becomes the Conversions API. Meta's Node.js library uses the old name in version 7.0.2 and the new one in version 8.0.0,[^4] the update for Graph API v8.0, released on August 4[^5] |
| 2021 | Apple's tracking prompt arrives. Meta answers with Aggregated Event Measurement, which demands domain verification and a ranking of eight events per domain, according to the agency Adviso.[^6] Meta's reporting API begins to default to 7-day click and 1-day view[^7] |
| October 28, 2021 | The Facebook company becomes Meta[^8] |
| May 15, 2023 | Meta announces the end of event ranking and of required domain verification, according to Adviso[^6] |
| January 2025 | Limits on health advertisers' lower-funnel data are due to start, as reported by Marketing Brew[^9] |
| September 2, 2025 | Meta starts to block custom conversions that suggest health conditions or financial status[^10] |
| January 12, 2026 | 7-day view and 28-day view results disappear from the Ads Insights API[^11][^15] |
| March 3, 2026 | Meta announces that click-through attribution will count link clicks only, and renames engaged-view attribution engage-through, as reported by PPC Land[^14] |
| November 4, 2026 | Graph and Marketing API v27.0[^12] |
| November 5, 2026 | The date an Ads Manager notice gave for the link-click rule, according to the agency Sociallyin[^15] |

Meta also renamed Business Manager to business portfolio, pixels to datasets, and the Meta Pixel Helper extension to Meta Ads Data Advisor.[^13] We could not confirm dates for these.
