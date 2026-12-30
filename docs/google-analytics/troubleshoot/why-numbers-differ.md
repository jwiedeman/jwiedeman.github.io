---
title: Why the numbers differ
summary: Two GA4 screens can show different totals because of processing delay, sampling, thresholds, the (other) row, estimated counts or scope. How to tell which one it is.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/13331292
    quotes:
      - "it is indicated in the data quality icon with the percentage of data used to create the results"
      - "Analytics uses a portion of the data and then scales up"
      - "10 million events for standard Google Analytics properties and up to 1 billion events for Google Analytics 360 properties"
      - "initial default of 100 million events per query"
      - "Filtering large datasets by country may result in data sampling in standard Google Analytics reports and Explore"
      - "In most cases discrepancy rates are less than 1%, but they can be higher"
  - url: https://support.google.com/analytics/answer/13331684
    quotes:
      - "Analytics surfaces only the most common dimension values and condenses less common values under the (other) row"
      - "Any dimension with more than 500 values should be considered a high-cardinality dimension"
      - "Don't use a custom dimension to create a distinct identifier for each user."
      - "While a standard report with one dimension is rarely affected by an (other) row, reports with secondary dimensions, filters, or comparisons are more likely to include an (other) row."
      - "You may see a warning about the (other) row in the data quality icon"
  - url: https://support.google.com/analytics/answer/9383630
    quotes:
      - "Data thresholds are system defined. You can't adjust them."
      - "includes demographic data or audiences defined using demographic data"
      - "the row containing that data may be withheld if there aren't enough total users"
      - "Expanding the date range may increase the number of users who triggered an event, enabling you to see the previously thresholded data."
      - "the data quality indicator at the top of the report includes the message"
      - "Analytics doesn't export data from Google signals to BigQuery."
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Data processing can take 24-48 hours. During that time, data in your reports may change."
      - "Standard intraday 2-6 hours"
      - "11:30 am Daily data is ready in Explore"
      - "3:30 pm Daily data is ready in Reports"
      - "Google Analytics ignores events that arrive more than 2 calendar days, plus today after the events are triggered."
      - "Attribution credit for key events can change for up to 12 days after the key event is recorded"
      - "Data may not be synchronized between Explorations and Reporting."
  - url: https://support.google.com/analytics/answer/12253918
    quotes:
      - "The number of unique users who engaged with your site or app in the specified date range."
  - url: https://support.google.com/analytics/answer/10597962
    quotes:
      - "you may notice decimals or \"fractional credit\""
      - "Google Analytics reporting uses the Google Analytics property time zone. Google Ads reporting uses the Google Ads account time zone."
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "At 95% confidence interval, the precision might be ±1.63% for session count."
      - "Google Analytics uses HyperLogLog++ (HLL++) algorithm to estimate cardinality for common metrics including Active Users and Sessions."
      - "None of the modeled data is available in the BigQuery event export."
      - "BigQuery dataset will contain cookieless pings collected by GA and each session will have a different user_pseudo_id"
      - "you will need to filter and keep only the active users to make the numbers comparable to the GA UI"
      - "comparisons should be made on data older than 72 hours"
  - url: https://support.google.com/google-ads/answer/6270625
    quotes:
      - "calculated based on the time of the click, not the time of the conversion"
      - "Discrepancies, often up to 20%, are expected due to different attribution models"
      - "differences may still exist due to varying attribution models, lookback windows, and how each platform processes data"
      - "Using \"All conv. (by conv. time)\" helps reconcile differences between click-date and conversion-date reporting."
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "use the Conversions performance report in the Google Analytics Advertising section"
  - url: https://support.google.com/analytics/answer/10976610
    quotes:
      - "To get the full benefit of the first two options, you need to collect user IDs."
      - "As a consequence your reports are subject to data thresholds."
      - "Device based: Uses only the device ID and ignores all other IDs that are collected."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/reporting-data-expectations
    quotes:
      - "If a report row contains a small number of users, that row may be excluded from the results."
order: 3
---

Look at the data quality icon at the top of the report first. It names sampling,[^1] thresholds[^3] and (other)[^2] when they apply.

| What you see | Cause | What to do |
|---|---|---|
| Recent days are low, or change later | Still processing | Wait 48 hours |
| Icon shows a percentage of data | Sampling | Shorter dates, standard report, or BigQuery |
| Rows missing | Threshold | Longer dates; remove demographics |
| A row called (other) | Too many distinct values | Fewer dimensions; BigQuery |
| Users or sessions differ by about 1 to 2% | Estimated counts | Accept it |
| Key events contain decimals | Data-driven attribution[^6] | [Expected](doc:google-analytics/use/attribution) |

## Processing delay

On a free property, part of the day's data arrives in 2 to 6 hours. The complete day is typically ready the next day, in Explore around 11:30 am and in reports around 3:30 pm, in the property's time zone. Google advises allowing [[fact:google-analytics#processing_time]].[^4]

So an exploration and a report can disagree for a few hours, and Google says the two may not be in step.[^4] Events from a device that was offline are accepted for two days after the day they happened. Credit for key events can move for 12 days.[^4]

## Sampling

A query that touches more than [[fact:google-analytics#sampling_limit]] on a free property uses part of the data and scales up. In 360 the default is 100 million, and Explore can go to 1 billion. Filtering a very large property by country can cause sampling even in standard reports.[^1] Small segments suffer most: a 10% sample of a group of 50 people means little.

## Thresholds

GA4 hides rows that might identify someone. It happens with demographics, audiences built on them, and search queries, when few people are involved. You cannot switch it off. Widen the dates or remove the sensitive dimension.[^3] Rows with very few users can also be left out when a report uses custom or very detailed dimensions.[^11]

The [reporting identity](doc:google-analytics/setup/user-id#choose-how-people-are-counted) matters too: Google says properties that use User-IDs in reports are subject to thresholds.[^10] Switching to **Device-based** for a moment is a quick test.

## The (other) row

Each report table has a maximum number of rows. Past it, the rarest values are merged into **(other)**. Page addresses with unique IDs are a typical cause, and so are custom dimensions that hold a user ID. Google treats any dimension with more than 500 values as a risk.[^2]

Standard reports with one dimension suffer least. A second dimension, filter or comparison makes it more likely.[^2]

## Estimated counts

Users and sessions are estimated with a method called HyperLogLog++. Google gives an error of about ±1.63% for sessions, at 95% confidence.[^7] Mostly it is under 1%.[^1] You will not match BigQuery to the last digit.

## Sums that do not add up

Users are counted once per date range,[^5] so they cannot be added. Someone who visits on Monday and Tuesday is one user for the week but appears on both days. The same applies across channels and pages.

## GA4 against BigQuery

Besides the above, the export has no modeled visitors[^7] and no Google signals data.[^3] If you use consent mode, it does contain the anonymous pings of people who refused, and each of their sessions looks like a new user. Reports show *active* users, so filter on `is_active_user`. Compare dates more than three days old,[^7] with the **Device-based** reporting identity if you count `user_pseudo_id`.

## GA4 against Google Ads

Suppose someone clicks an ad on January 31 and buys on February 2. The purchase appears to fall in different months depending on the Google Ads column.[^8]

| Google Ads column | Where to look for this sale |
|---|---|
| All conv. | January 31, the date of the click |
| All conv. (by conv. time) | February 2, the conversion date |

Compare the same conversion action by conversion time first. Check the time zones in both accounts,[^6] then compare [attribution models and lookback windows](doc:google-analytics/use/attribution). Google says to expect discrepancies, "often up to 20%", because the attribution models differ.[^8] That figure cannot tell you whether your own setup is working.

For conversion comparisons, use the **Conversion performance** report in GA4's Advertising section.[^9] Compare traffic separately. A visitor can click twice during one session or leave before the tag loads, so a difference between clicks and sessions alone does not establish that conversions are missing.
