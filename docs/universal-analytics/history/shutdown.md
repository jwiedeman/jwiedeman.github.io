---
title: Shutdown
summary: Recording stopped on 1 July 2023, or a year later for 360. In July 2024 Google closed the reports and the API and deleted the data.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Starting March 2023: If you didn't manually migrate your active standard Universal Analytics property to a new Google Analytics 4 property and didn't opt out of an automatic property creation"
      - "Starting July 1, 2023: Standard Universal Analytics properties stopped processing hits"
      - "Some properties continued to process data for a short period after this as we staged the shutdown of Universal Analytics."
      - "You'll be able to access your previously processed data in your Universal Analytics property until July 1, 2024."
      - "Universal Analytics 360 properties with a current 360 order (Google Analytics 4 or Universal Analytics) received a one-time processing extension ending on July 1, 2024."
      - "January 29, 2024: The following Universal Analytics features will be deprecated"
      - "Early March, 2024: The following Universal Analytics features will be deprecated"
      - "Unsampled reports. All queries above 1 million sessions will now be subject to sampling."
      - "Remarketing, key event export and bidding optimization"
      - "Universal Analytics property creation"
      - "BigQuery export and backfill of historical data from Universal Analytics 360 properties can only be requested up to and including June 30, 2024."
      - "You won't be able to access any Universal Analytics properties or the API (not even with read-only access), and all data will be deleted."
      - "the full Universal Analytics shutdown will happen within a week"
      - "tools relying on an API, such as Looker Studio, will not show any Universal Analytics data"
      - "Universal Analytics goals and ecommerce transactions will stop measuring new conversions"
      - "Universal Analytics audience lists will be closed"
      - "You will not have access to any current or historical Universal Analytics data"
      - "the full Universal Analytics shutdown will happen on July 1st or within the week for most users"
      - "properties currently in an active BigQuery backfill will show in the interface for the full duration of that backfill"
      - "Demographic and Interest reports"
      - "Realtime BigQuery Export"
      - "Already exported data remains available in BigQuery."
      - "This snapshot of your settings will continue to be used to send data to your GA4 property even after your Universal Analytics properties have been deleted."
      - "Your Google Analytics account will continue to work, but after July 1, you will only see GA4 properties in your account."
  - url: https://blog.google/products/marketingplatform/analytics/prepare-for-future-with-google-analytics-4/
    quotes:
      - "Mar 16, 2022"
      - "All standard Universal Analytics properties will stop processing new hits on July 1, 2023."
      - "Universal Analytics was built for a generation of online measurement that was anchored in the desktop web, independent sessions and more easily observable data from cookies."
      - "This measurement methodology is quickly becoming obsolete."
      - "users are increasingly expecting more privacy protections and control over their data"
      - "It allows businesses to see unified user journeys across their websites and apps"
  - url: https://blog.google/products/marketingplatform/analytics/turn-insights-roi-google-analytics/
    quotes:
      - "Oct 27, 2022"
      - "we're moving the Universal Analytics 360 properties' sunset date from October 1, 2023 to July 1, 2024"
      - "Behavioral modeling uses machine learning to fill gaps in your understanding of customer behavior when cookies and other identifiers aren't available."
      - "The earlier you do this, the more historical data and insights you will have in Google Analytics 4."
  - url: https://martech.org/the-universal-analytics-shutdown-has-finally-begun/
    quotes:
      - "Google has advised that today's UA shutdown is being rolled out in stages"
  - url: https://developers.google.com/analytics/legacy/universal-analytics
    quotes:
      - "The link you clicked was to documentation on the legacy version, Universal Analytics."
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
order: 2
---
## What happened when

The two announcements are on Google's blog, in [March](https://blog.google/products/marketingplatform/analytics/prepare-for-future-with-google-analytics-4/) and [October 2022](https://blog.google/products/marketingplatform/analytics/turn-insights-roi-google-analytics/).[^2][^3] The other dates are from Google's shutdown article.[^1]

| Date | Standard | 360 |
|---|---|---|
| 16 March 2022 | End announced for 1 July 2023 | End announced, a few months later than standard |
| 27 October 2022 | No change | Moved from 1 October 2023 to 1 July 2024 |
| March 2023 | GA4 properties created automatically, unless the owner opted out | Not included |
| [[fact:universal-analytics#standard_stop]] | Recording stopped, in stages. Reports stayed readable for a year | Continued, if there was a current 360 order |
| 29 January 2024 | Realtime, cohort, lifetime value and some other reports withdrawn | The same |
| Early March 2024 | New properties, annotations and demographic reports withdrawn | Also unsampled reports, custom tables and the realtime BigQuery export |
| Early March 2024, traffic from the European Economic Area only | Remarketing, and sending conversions to ad products for bidding, withdrawn | Also the daily BigQuery export of data from linked ad products |
| 30 June 2024 | | Last day to request a BigQuery export or backfill |
| [[fact:universal-analytics#final_stop]] | Access to reports and the API ended, for most users within the week, and data was deleted | The same. Properties still being copied to BigQuery stayed visible until that finished |

If a chart has a final figure in early July 2023, remember that the cut-off was staggered.[^4] The last days can be incomplete, and differ from one property to the next.

Google has since edited its March 2022 announcement, which now gives only the later 360 date. The October post records the earlier one.[^3]

## What was lost

- Reports, the reporting API and everything built on it, such as Looker Studio dashboards.[^1]
- Goals, ecommerce transactions and audiences that linked Google Ads accounts had been using.[^1] Campaigns that bid on them had to be moved to GA4.
- Settings: filter rules, goal definitions, and the list that says what each [custom dimension](doc:universal-analytics/setup/custom-dimensions) number meant. They went with the interface and the API.[^1]
- The developer guides. Their addresses now lead to [one page](https://developers.google.com/analytics/legacy/universal-analytics) saying the product is no longer available.[^5]

## What was not

- Anything you had exported, including BigQuery tables from 360.[^1]
- The old tags in your pages. A saved copy of the **connected site tag** settings still passes data from them to GA4 on some sites.[^1] See [Remove old code](doc:universal-analytics/troubleshoot/remove-old-code#2-check-whether-ga4-depends-on-it).
- The account itself, with any GA4 properties in it.[^1]

## Why Google did it

Google's stated reason was that Universal Analytics was built for desktop websites, separate sessions and cookies that are easy to read, and that this was going out of date. It also pointed to privacy.[^2] GA4 puts websites and apps in one model[^2] and fills gaps with estimates.[^3]

GA4 was not a new version of the same reports but a different product, and its history began only when you set it up.[^3] People with a working setup had to build another. The lesson applies to any hosted tool: keep your own copy of the numbers that matter. For GA4, the [BigQuery export](doc:google-analytics/setup/bigquery-export) does that.
