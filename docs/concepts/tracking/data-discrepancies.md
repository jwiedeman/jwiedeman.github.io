---
title: "Tools that disagree"
group: "When data is missing or wrong"
order: 5
summary: "Why analytics tools, ad platforms and your order system report different visits, visitors and conversions, and how to tell a difference in rules from a broken tag."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/target/using/integrate/a4t/understanding-expected-data-variances
    quotes:
      - "What variance is normal when Analytics is not used as the reporting source? 15-20% is normal, even with similar data sets."
      - "35-50% is possible with systems that count differently"
      - "As long as the differences and trends remain consistent, the data remains valuable and useful."
      - "If the differences and trends are inconsistent, it could mean that something is set up incorrectly."
      - "caused by visitors who exit the page before it fully loads"
  - url: https://experienceleague.adobe.com/en/docs/analytics/components/metrics/visits
    quotes:
      - "If more than 30 minutes lapse between hits, a new visit begins."
      - "for more than 12 hours, a new visit automatically starts"
      - "a new visit is counted after 2500 image requests"
      - "more than 100 hits that occur in the first 100 seconds of the visit, the visit automatically ends"
      - "you would see a visit attributed to both Monday and Tuesday. However, the total visit metric is deduplicated"
  - url: https://matomo.org/faq/general/faq_36/
    quotes:
      - "A visitor performs an action more than 30 minutes after their last tracked interaction."
      - "A visitor arrives through a new campaign source, including updated campaign parameters or advertising click IDs."
      - "If a visitor remains active across midnight, Matomo records a new visit for the new day"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "ends when no action is taken for 30 minutes"
      - "If a person visits from multiple devices or on multiple days, they are counted as separate visitors."
  - url: https://plausible.io/data-policy
    quotes:
      - "hash(daily_salt + website_domain + ip_address + user_agent)"
      - "The salt is rotated and deleted every 24 hours."
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "In Universal Analytics, sessions would reset at midnight."
      - "the primary user metric used for reporting in GA4 is Active Users"
      - "At 95% confidence interval, the precision might be ±1.63% for session count."
  - url: https://experienceleague.adobe.com/en/docs/analytics/admin/admin-tools/manage-report-suites/edit-report-suite/report-suite-general/general-acct-settings-admin
    quotes:
      - "Determines the date and time associated with your report data."
      - "Changing the time zone for a live report suite creates either a spike or gap in report data."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - "We determine if events are identical based on their **ID** and **name**."
      - "If you send us two consecutive browser events with the same information, we do not discard either."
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
      - "you can configure different lookback windows for clicks and for impressions"
      - "tracking for each starts at the initial site visit"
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

Two systems will not agree, because each has its own rules for what a visit, a visitor or a conversion is. The useful question is whether the gap is steady. Comparing two of its own products that count separately, Adobe calls a 15 to 20% difference normal even with similar data, and 35 to 50% possible when the systems count differently. Consistent differences leave the data usable; inconsistent ones can mean something is set up wrong.[^1]

Before anything else, set both tools to the same time zone and compare full days that are at least three days old. If the zones differ, daily figures differ even when the monthly totals nearly match. Do not change the zone casually on a live property: in Adobe Analytics that leaves a spike or a gap in the data.[^7]

## Compare page views first

Page views have the fewest rules, so they show whether both tags are collecting the same traffic. Pick one page and one day.

- **Page views differ a lot.** The problem is collection. One tag may be missing from a template, fire twice, wait for a different consent choice, or be [blocked](doc:concepts/tracking/ad-blocker-impact) more often than the other. Position matters too: a tag that loads late misses visitors who leave before the page finishes loading.[^1]
- **Page views agree but visits or visitors do not.** The tools define the words differently.

Then repeat the check for one browser at a time. A gap that sits mostly in Safari or Firefox points to [tracking protection](doc:concepts/tracking/cross-browser-testing), not to your setup.

## Rules that split a visit

All three tools below end a visit after 30 minutes without activity by default.[^2][^3][^4] The differences are in the other rules.

| | Adobe Analytics[^2] | Matomo[^3] | Plausible[^4] |
|---|---|---|---|
| Midnight | Same visit. It shows under both days but once in the total | New visit | Not stated |
| New campaign link during a visit | Not among its rules for ending a visit | New visit | Not stated |
| Other limits | 12 hours of activity, 2,500 hits, or 100 hits in the first 100 seconds | None listed | None listed |

Google Analytics changed sides on midnight: Universal Analytics reset sessions then and GA4 does not. Adding up GA4's daily sessions therefore counts a session that crosses midnight twice.[^6]

A site that puts campaign tags on its own internal links will see Matomo report more visits than Adobe from the same page views.

## Rules that split a visitor

Tools that store an ID in a cookie can recognize a returning browser. Plausible stores none. Someone who comes back on another day is a new visitor by design,[^4] because the identifier is a hash with a salt that is deleted every 24 hours.[^5] Compare such a tool with a cookie-based one on a single day only; over a month its count will be far higher.

GA4 has two traps of its own. "Users" in its reports usually means active users, not everyone who sent an event, and its user and session counts are estimates. Google says the error on a session count might be ±1.63%, at 95% confidence.[^6] [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) covers gaps inside GA4 itself.

## Conversion counts that differ

Your order system says what was sold. Analytics says which source each sale came from. An ad platform says how many sales followed its own ads. Only the first is a count of sales, so settle the total against it first.

Take one closed week and compare the shop's order numbers with the transaction IDs in analytics. Compare the lists, not the totals, which can match by accident.

| What the lists show | Likely causes |
|---|---|
| Orders missing from analytics | Tag blocked, consent refused, or a buyer who paid on another site and never came back. [Size the gap](doc:concepts/tracking/events-not-firing#size-the-gap) |
| The same ID more than once | Thank-you page reloaded, or [two tags sending the same event](doc:concepts/tracking/duplicate-events) |
| IDs the shop does not know | Test orders, or a shared tag on another site |
| Orders match, amounts do not | Tax, shipping, refunds or currency. See [revenue that does not match](doc:concepts/ecommerce-tracking/revenue-discrepancies) |

Each platform has its own rule for repeats. Meta merges a browser event and a server event when the event name and ID match and both arrive within 48 hours, but keeps both of two identical events from the browser.[^8] Without an ID it has [a weaker fallback](doc:meta-ads/setup/deduplication#the-fallback-fbp-or-external-id). Google Ads has a setting on each conversion action: one conversion per click, or every one.[^9] "One" suits leads and will undercount a customer who orders twice.

## Rules that move the credit

Once the orders agree, what remains is attribution, and no tag change will remove it. Adobe, which sells both an ad platform and an analytics tool, documents the reasons:[^10]

- **The date.** A click on January 1 that leads to a sale on January 5 can be reported on January 1 by the ad platform and on January 5 by analytics.
- **The window.** With a 60-day window in one system and 30 days in the other, a sale on day 45 counts only in the first.
- **What each system can see.** A buyer sees a display ad, clicks a search ad, then clicks an email. The ad platform credits search, because it knows nothing about the email. Analytics credits the email.
- **Views.** An ad platform's clock can start when the ad is shown. Analytics starts at the first visit to the site.

Two ad platforms can each claim the same order and both be following their own rules, so never add their totals together.

Take out view-through conversions before you compare. In Google Ads they have their own metric, for people who saw an image or rich media ad and later converted without interacting with another ad.[^11] In Meta, a report can be filtered to click windows alone;[^16] [attribution settings](doc:meta-ads/use/attribution) explains which windows exist.

## Line up the dates before comparing days

| Platform | What the date means |
|---|---|
| Google Ads | The main columns go by the ad, not the sale: an imported conversion, for example, is reported on the date of the ad impression that was clicked.[^15] To compare with a shop or analytics, use **Conversions (by conv. time)**,[^14] where the date is the conversion date[^11] |
| Meta Ads | Since June 10, 2025 the reporting API follows Ads Manager and dates purchases on your site by when they happened[^12] |
| Microsoft Advertising | Reports requested through the API without a time zone use US Pacific time[^13] |

Recent days are also incomplete; [stale data](doc:concepts/tracking/data-freshness) lists how long each source takes to settle.

## Which number to use

| Decision | Use |
|---|---|
| Revenue, stock, commission | Order system |
| Comparing channels with each other | One analytics tool, one attribution model, for every channel |
| Comparing campaigns inside one ad platform | That platform's own numbers |
| Whether the ads caused sales at all | None of these. Run a holdout or lift test |

## Record the normal gap

Once the causes are known, write the usual ratio down, such as "Matomo shows 1.15 visits for each Adobe visit" or "Meta claims 1.3 sales for each real order". Check it weekly. A ratio that jumps on one day means a tag, a consent banner or a setting changed.

If you are replacing one tool with another, run both for at least a month to get that ratio, and mark the change wherever you join the old and new figures.
