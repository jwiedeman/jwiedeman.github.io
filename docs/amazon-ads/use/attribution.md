---
title: Attribution windows
summary: Sponsored Products credits sales within 7 days of an ad for sellers and 14 days for vendors, other Amazon ad types use 14 days unless a DSP campaign sets its own, and some campaign types also count sales after a view, with a shorter window in the store since January 2026.
status: proven
checked: 2026-12-22
recheck: 2027-06-30
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/reporting/ads-v1/overview.md
    quotes:
      - "7-day look-back for sellers and 14-day look-back for vendors—consistent with the advertising console and downloadable reports"
      - "The standard look-back is 14 days, except for DSP campaigns using flexible look-back windows, where metrics reflect the advertiser-selected click and view windows."
      - "Conversion metrics no longer include a look-back interval in their names."
      - "some metrics now represent broader definitions and may return different values from before"
      - "Campaigns that do not measure view-through attribution (e.g., Sponsored Products or Sponsored Brands CPC) will continue to report 0 for conversions from views."
      - "This update aligns DSP with Sponsored Ads"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/conversions/01-overview.md
    quotes:
      - "Conversions are ad-attributed if a user was served a traffic event within the 28-day period prior to the conversion event."
      - "distributes conversion credit across customer touch points"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/how-to.md
    quotes:
      - "the last-clicked tag in the 14-day window gets full credit"
      - "performs historical restatements every 1, 7, and 28 days"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/reporting/ads-v1/metrics/amazon-retail-conversions/purchases.md
    quotes:
      - "The number of purchases attributed to an ad view."
      - "The number of purchases attributed to an ad interaction. This is measured using multi-touch attribution."
      - "purchases, orders14d, purchases7d, purchases14d [SP: 7d sellers / 14d vendors]"
      - "Because Netflix ads are measured outside standard Amazon Ads attribution, the same purchase may be attributed to both a Netflix ad and an Amazon ad."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/release-notes/index.md
    quotes:
      - "Conversion metrics are reported on traffic date (the date of ad interaction) rather than conversion date, aligning Amazon DSP with Sponsored Ads"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "Count every event counts every conversion after an ad view or click."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/reporting/v3/faq.md
    quotes:
      - "Reporting API v3 will be deprecated on June 30, 2027."
  - url: https://advertising.amazon.com/resources/whats-new/view-attribution-updates-for-amazon-store-ads
    quotes:
      - "We are introducing a shopping-signal enhanced last-touch attribution model on January 1, 2026"
      - "applies a shorter attribution window to reflect shopper behavior in the store"
      - "Sponsored Brands, Sponsored Display campaigns billed on a viewable impression (vCPM) basis"
      - "Amazon DSP campaigns that serve ads in the Store"
      - "include all ad views for eligible campaigns within a 14-day window as"
      - "Click-based attribution remains unchanged."
order: 1
---

An [attribution window](doc:concepts/tracking/attribution-windows) is how long after an ad Amazon still credits a conversion to it.

| Ads | Window |
|---|---|
| Sponsored Products | [[fact:amazon-ads#sp_window]][^1] |
| Everything else | 14 days,[^1] but shorter for some views in the store (below)[^8] |
| DSP (now DVA) campaigns with flexible windows | The click and view windows you chose[^1] |
| Amazon Attribution (outside ads that lead to Amazon) | 14 days, last click[^3] |

So a seller and a vendor who advertise the same product get different results from the same ads. An agency should not put their Sponsored Products figures side by side.

Amazon's overview of conversion tracking also mentions 28 days, as the period in which an ad must have been served for a conversion to count as ad-attributed.[^2] The reporting guide's 14 days is the figure that describes the reports.

## Which campaigns count views

Sponsored Products, and Sponsored Brands bought per click, credit clicks only and report zero conversions from views.[^1] The other types can credit a purchase after an ad was only seen, and purchases from views and from clicks are separate metrics.[^4] For conversions on your own site, the counting method on each [conversion definition](doc:amazon-ads/setup/track-events#turn-events-into-conversions) also takes in views.[^6]

Your web analytics tool sees only visits that begin with a click, so where views count, Amazon's number can be higher. Compare it with the from-clicks metric before you decide that something is broken.

Since 1 January 2026 Amazon credits fewer views on ads in its store. The change covers Sponsored Brands and Sponsored Display billed per viewable impression, and DSP ads shown in the store. Credit goes to views early in the shopping journey, within a shorter window whose length the announcement does not give. Clicks are unaffected. The old 14-day count of every view survives as separate metrics marked **all views**, which are the ones to use when you compare with 2025.[^8]

## Last touch and multi-touch

Purchase metrics also exist in a multi-touch version,[^4] which shares the credit among the ads a person met.[^2] Do not set a multi-touch figure from one report beside a standard figure from another. Netflix is a special case: Amazon measures those ads separately, so one purchase can be credited to a Netflix ad and an Amazon ad at once.[^4]

## Old reports and new ones do not match

Older exports and API reports put the window in the metric name, as in `purchases7d` or `purchases14d`.[^4] The current reporting API drops it and applies the right window for each campaign type.[^1] Two changes move the totals of display, video and audio campaigns:

- Conversions are now dated by the day of the ad, not the day of the sale.[^5] Sponsored ads already worked that way.[^1]
- `metric.purchases` now has a broader definition. For promoted products only, use `metric.purchasesPromoted`.[^1]

Version 3 of the reporting API is to be deprecated on 30 June 2027,[^7] so anything built on it will meet both changes.

## Recent days keep growing

Because conversions are dated by the ad, yesterday's ads can still earn sales for two weeks. Treat the last 14 days as provisional and never judge a campaign on last week's return. Amazon Attribution also restates its figures after 1, 7 and 28 days.[^3]
