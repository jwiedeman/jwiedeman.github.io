---
title: "Conversion counts that differ"
group: "When data is missing or wrong"
order: 6
summary: "Why ad platforms, analytics and your order system report different numbers of sales, and the order in which to check them."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - "We determine if events are identical based on their **ID** and **name**."
      - "If you send us two consecutive browser events with the same information, we do not discard either."
      - "We compare the server event with the previously sent browser event."
      - "events are only deduplicated if they are received within 48 hours"
  - url: https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v25/enums/conversion_action_counting_type.proto
    quotes:
      - "Count only one conversion per click."
      - "Count all conversions per click."
  - url: https://experienceleague.adobe.com/en/docs/advertising/integrations/analytics/data/data-variances
    quotes:
      - "Adobe Advertising attributes the conversion to the initial visit because the conversion occurred within the 60-day lookback window."
      - "the conversion is reported on January 1, when the click occurred. In Analytics, the same conversion is reported on January 5."
      - "so it would credit paid search for the conversion. Marketing Channels, however, has access to all three channels, so it would credit Email for the conversion."
      - "tracking for each starts at the initial site visit"
      - "the same data sets from different systems rarely match completely"
  - url: https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v25/common/metrics.proto
    quotes:
      - "optional double conversions_by_conversion_date = 243;"
      - "column means the conversion date"
      - "These happen when a customer sees an image or rich media ad, then later"
      - "completes a conversion on your site without interacting with"
  - url: https://developers.facebook.com/docs/marketing-api/insights/best-practices/
    quotes:
      - "Beginning June 10, 2025, to reduce discrepancies with Meta Ads Manager"
      - "whereas off-Meta actions (e.g., Web Purchases) will leverage conversion-based reporting time"
  - url: https://learn.microsoft.com/en-us/advertising/guides/reports?view=bingads-13
    quotes:
      - "If you do not choose a time zone, the Reporting service uses PacificTimeUSCanadaTijuana by default."
  - url: https://developers.google.com/google-ads/api/docs/conversions/reporting
    quotes:
      - "Conversions (by conv. time)"
      - "metrics.conversions_by_conversion_date"
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "impression date of the original click, not the date of"
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights
    quotes:
      - "The attribution window determines the window (e.g. 7d) and engagement type (e.g click) that’s used as a filter to report actions."
---

The three systems answer different questions. Your order system says what was sold. Analytics says which source each sale came from. An ad platform says how many sales followed its own ads. Only the first is a count of sales, so settle the total against it before you look at who gets the credit.

## First: did every order arrive once?

Take one closed week. Export the order numbers from the shop and the transaction IDs from analytics, and compare the lists, not the totals. Totals can match by accident, with ten orders missing and ten counted twice.

| What the lists show | Likely causes |
|---|---|
| Orders missing from analytics | Tag [blocked](doc:concepts/tracking/ad-blocker-impact), consent refused, or the buyer never reached the thank-you page after paying on another site |
| Orders missing in one browser or payment method only | A fault in that path. Buy something that way and watch the request |
| The same ID more than once | Thank-you page reloaded, or [two tags sending the same event](doc:concepts/tracking/duplicate-events) |
| IDs the shop does not know | Test orders, or a shared tag on another site |

Each platform has its own rule for repeats. Meta merges a browser event and a server event when the event name and ID match and both arrive within 48 hours. Without an ID it can fall back on the name plus the visitor's `fbp` or `external_id`, but that does nothing for two identical events from the browser: both are kept.[^1] Google Ads has a setting on each conversion action: one conversion per click, or every one.[^2] "One" suits leads and will undercount a customer who orders twice.

If the amounts differ but the orders match, the cause is usually tax, shipping, refunds or currency. See [revenue that does not match](doc:concepts/ecommerce-tracking/revenue-discrepancies).

## Then: which rule moved the credit?

Once the totals agree, what remains is attribution, and no tag change will remove it. Adobe, which sells both an ad platform and an analytics tool, says that data from different systems rarely matches completely, and documents the reasons:[^3]

- **The date.** A click on January 1 that leads to a sale on January 5 can be reported on January 1 by the ad platform and on January 5 by analytics.
- **The window.** With a 60-day window in one system and 30 days in the other, a sale on day 45 counts only in the first.
- **What each system can see.** A buyer sees a display ad, clicks a search ad, then clicks an email. The ad platform credits search, because it knows nothing about the email. Analytics credits the email.
- **Views.** An ad platform's clock can start when the ad is shown. Analytics starts at the first visit to the site.

The third point explains why platform totals add up to more than your sales. Two ad platforms can each claim the same order and both be following their own rules. Never add them together.

## Line up the dates before comparing days

| Platform | What the date means |
|---|---|
| Google Ads | The main columns go by the ad, not the sale: an imported conversion, for example, is reported on the date of the ad impression that was clicked.[^8] To compare with a shop or analytics, use **Conversions (by conv. time)**,[^7] where the date is the conversion date[^4] |
| Meta Ads | Since June 10, 2025 the reporting API follows Ads Manager and dates purchases on your site by when they happened[^5] |
| Microsoft Advertising | Reports requested through the API without a time zone use US Pacific time to decide what "yesterday" is[^6] |

So a day in Meta can be set against a day in the shop, while a day in Google Ads' main columns cannot. Recent days are also incomplete; [stale data](doc:concepts/tracking/data-freshness) lists how long each source takes to settle.

Take out view-through conversions as well. In Google Ads they have their own metric, for people who saw an image or rich media ad and later converted without interacting with another ad.[^4] In Meta, a report can be filtered to click windows alone;[^9] [attribution settings](doc:meta-ads/use/attribution) explains which windows exist and which one is the default.

## Which number to use

| Decision | Use |
|---|---|
| Revenue, stock, commission | Order system |
| Comparing channels with each other | One analytics tool, one attribution model, for every channel |
| Comparing campaigns inside one ad platform | That platform's own numbers |
| Whether the ads caused sales at all | None of these. Run a holdout or lift test |

Keep the ratio of platform conversions to real orders for each platform and watch it over time. A steady ratio is normal. A sudden change means a tag, a consent banner or an attribution setting changed.
