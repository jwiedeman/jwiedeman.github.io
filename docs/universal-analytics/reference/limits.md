---
title: Limits and sampling
summary: The collection limits, the point at which custom reports became estimates, and why small values disappeared into an (other) row.
status: reviewed
checked: 2026-12-23
sources:
  - url: https://marketingplatform.google.com/about/analytics/terms/us/
    quotes:
      - "UA Properties for up to 10 million Hits per UA Property per month"
  - url: https://support.google.com/analytics/answer/1070983
    quotes:
      - "there is no assurance that the excess hits will be processed"
      - "a warning may be displayed in the user interface and you may be prevented from accessing reports"
      - "Adding view filters does not reduce the number of hits you send to Google."
      - "For Analytics 360 accounts, this limit is extended to 2 billion hits per month."
      - "Standard accounts that send more than 200,000 sessions per day to Analytics will result in the reports being refreshed only once a day."
  - url: https://support.google.com/analytics/answer/1033068
    quotes:
      - "The first 10 event hits sent to Analytics are processed immediately, thereafter processing is rate-limited to one event hit per second."
      - "The first 20 event hits sent to Analytics are processed immediately, thereafter processing is rate-limited to two event hits per second. A maximum of 500 hits per session are processed."
      - "This limit applies to all hits except ecommerce item or transaction hits."
      - "avoid scripting a video to send an event for every second played"
  - url: https://www.cardinalpath.com/blog/comparing-universal-analytics-to-google-analytics-4-15-key-differences-to-know
    quotes:
      - "200,000 per users per day"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "b.length<=8192"
  - url: https://support.google.com/analytics/answer/9964640
    quotes:
      - "hits are processed if they arrive within 4 hours of the close of the preceding day"
  - url: https://support.google.com/analytics/answer/2637192
    quotes:
      - "Default reports are not subject to sampling."
      - "However, if you use the auto-tagging override feature, you may experience sampling in some of your Google Ads reports."
      - "Analytics Standard: 500k sessions at the property level"
      - "Analytics 360: 100M sessions at the view level"
      - "a maximum sample of 1M conversions"
      - "a maximum of 100K sessions"
      - "This report is based on N% of sessions"
  - url: https://support.google.com/analytics/answer/1009671
    quotes:
      - "Daily processed tables store a maximum of 50,000 rows for standard Analytics and 1,000,000 rows for Google Analytics 360."
      - "a maximum of 100k rows for standard Analytics and 150k rows for 360"
      - "Reduce the number of possible values in the Page dimension by filtering out any dynamic session/customer ID variables"
  - url: https://support.google.com/analytics/answer/1012040
    quotes:
      - "Goals are limited to 20 per reporting view."
  - url: https://support.google.com/analytics/answer/2709828
    quotes:
      - "360 accounts have 200 indices"
  - url: https://support.google.com/analytics/answer/2853423
    quotes:
      - "You can create up to five Content Groupings."
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-client.go
    quotes:
      - "must be a positive integer between 1 and 200, inclusive."
  - url: https://github.com/theiconic/php-ga-measurement-protocol/blob/master/README.md
    quotes:
      - "with a limit of 20 hits"
  - https://web.archive.org/web/20230118142632/https://developers.google.com/analytics/devguides/collection/analyticsjs/limits-quotas
  - https://web.archive.org/web/20230127003835/https://developers.google.com/analytics/devguides/collection/protocol/v1/devguide
  - https://web.archive.org/web/20230104171839/https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters
  - https://web.archive.org/web/20230123112915/https://developers.google.com/analytics/devguides/collection/gajs/gaTrackingCustomVariables
  - https://web.archive.org/web/20120510054954/https://developers.google.com/analytics/community/gajs_changelog
  - https://web.archive.org/web/20211201140250/https://marketingplatform.google.com/about/analytics-360/compare/
  - url: https://support.google.com/analytics/answer/1102152
    quotes:
      - "Each Analytics account can have up to 2,000 properties and each property can have up to 25 views."
  - https://web.archive.org/web/20221226171321/https://developers.google.com/analytics/devguides/collection/analyticsjs/enhanced-ecommerce
  - https://web.archive.org/web/20221209211217/https://developers.google.com/analytics/devguides/collection/gajs/gaTrackingEcommerce
---
Some of these limits are recorded only in archived copies of Google's developer guides, which is why this page is not marked as fully proven.

## Collection

| Limit | Standard | 360 |
|---|---|---|
| Hits per property per month | [[fact:universal-analytics#hits_per_month]][^1] | By contract, up to 2 billion[^2] |
| Hits per session, not counting standard ecommerce hits | [[fact:universal-analytics#hits_per_session]][^3] | The same |
| Hits per user per day | 200,000[^4] | The same |
| Burst rate, `analytics.js` and gtag.js | 20 hits, then 2 a second, except standard ecommerce hits[^3] | The same |
| Burst rate, `ga.js` events | 10 hits, then 1 a second[^3] | The same |
| Timing hits per day | 10,000 or 1% of page views, whichever is greater[^14] | The same |
| Size of one hit | 8 KB[^14][^5] | The same |
| One `/batch` request | 20 hits,[^13] 16 KB in total[^15] | The same |
| Late hits | Within 4 hours of the end of the previous day[^6] | The same |
| Data freshness | 24 to 48 hours, no promise[^2] | Within 4 hours, by agreement[^19] |

Hits over the session, day or burst limits were dropped without a message. The session limit mattered in practice: a page that sent an event on every scroll or every second of video could use up [[fact:universal-analytics#hits_per_session]], and the purchase at the end of the visit was lost if it was sent with a page view or event, as Enhanced Ecommerce did.[^3]

The monthly limit was not a switch. Google warned the owner and could stop showing reports. Filters did not help, because hits were counted before filtering.[^2]

A standard account with more than 200,000 sessions a day had its reports refreshed only once a day.[^2]

## Sampling

Default reports normally used unsampled data. Some Google Ads reports could be sampled if the property allowed manual campaign tags to override auto-tagging. Adding a segment or secondary dimension could also trigger an ad hoc query subject to sampling.[^7]

The thresholds were:[^7]

| Report | Sampled above |
|---|---|
| Custom query, standard | [[fact:universal-analytics#sampling_threshold]] in the date range, counted for the whole property |
| Custom query, 360 | 100 million sessions, counted for the view |
| Modified multi-channel funnels report | 1 million conversions |
| Flow reports | 100,000 sessions |

If an [old export](doc:universal-analytics/use/reports#before-you-use-an-old-export) says “This report is based on 5% of sessions”, treat its totals as estimates.[^7] For example, 12 conversions in a 5% sample would scale to 240. A single extra conversion in that sample would raise the estimate to 260. Do not multiply the reported estimate by 20 again.

If you have unsampled exports for separate months from the same view, you can add their session counts. Keep user counts separate. If January and February each had 100 users and 30 appeared in both months, the combined count was 170. Without the overlap, the two monthly totals alone cannot tell you how many distinct users visited.

## (other) rows

Reports were built from daily tables with a maximum number of rows: 50,000 in the standard version, 1,000,000 in 360. Tables covering several days held 100,000 and 150,000. Less common values beyond that were merged into **(other)**.[^8] Totals stayed right, but the list was incomplete.

The usual cause was addresses that contain a session or customer ID, which make every visit a new page.[^8]

## Configuration

| Item | Limit |
|---|---|
| Goals per view | [[fact:universal-analytics#goals_per_view]][^9] |
| Custom dimensions, custom metrics | [[fact:universal-analytics#custom_dimensions]] each, 200 in 360[^10] |
| Size of a custom dimension value | 150 bytes[^16] |
| Event category; action; label | 150; 500; 500 bytes[^16] |
| Content groupings per view | 5[^11] |
| Views per property | 25 by default.[^20] Google's 2021 sales page listed up to 200, or 400 in 360[^19] |
| Custom variables (`ga.js`) | 5.[^17] Name and value together 128 characters from January 2012, 64 before[^18] |
| Products in one hit | 200[^12] |

## Check the byte length of a saved label

To investigate a truncated event label, measure the original text in the browser console. Use a sample with the same characters if the original contains customer data.

```javascript
const label = "é".repeat(251);
console.log(label.length);                         // 251
console.log(new TextEncoder().encode(label).length); // 502 UTF-8 bytes
```

Each precomposed `é` takes two bytes in UTF-8. The sample exceeds the 500-byte event label limit[^16] even though a character count suggests room to spare. If all you have is the shortened report value, you cannot tell how long the original was.

## Ecommerce

These rules are only in the archived guides.

- Standard and Enhanced Ecommerce could not be used together on one property.[^21]
- Enhanced Ecommerce accepted a refund up to six months after the order.[^21]
- The names of the checkout steps were typed into **Ecommerce Settings** in each view.[^21]
- `ga.js` did not understand a thousands separator: `1,996.00` was read as 1.996.[^22]
