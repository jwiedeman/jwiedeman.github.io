---
title: Data retention
summary: GA4 deletes detailed data after two months unless you change it to 14. Standard reports are not affected, but explorations are.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/7667196
    quotes:
      - "You need the Editor role to set this option for a Google Analytics property."
      - "Event data retention: select the retention period you want."
      - "Analytics waits 24 hours before implementing the change. During this 24-hour period, you can revert your change"
      - "the change is applied to data that you have already collected and that you have not already deleted"
      - "When data reaches the end of the retention period, it is deleted automatically on a monthly basis."
      - "The data retention setting only affects explorations and funnel reports."
      - "does not affect standard aggregated reports (including primary and secondary dimensions) in your Google Analytics property, even if you create comparisons"
      - "The two-month retention period is always applied to age, gender, and interest data regardless of your settings."
      - "The maximum amount of time that Analytics will retain Google-signals data is 26 months"
      - "if the Analytics Data Retention setting is set to anything shorter than 26 months, the Google signed-in data will respect this shorter time frame"
      - "Google Ads data in Google Analytics is limited to a rolling 36-month window."
      - "This retention period also applies to key events data."
      - "50 months (360 only)"
      - "the event-level data retention setting is automatically reduced to 2 months and event-level data older than 2 months becomes inaccessible and is permanently deleted"
      - "Analytics will send a warning email to all property administrators"
      - "Turn this option ON to reset the retention period of the user identifier with each new event from that user"
      - "The reset feature applies to only user-level data."
  - url: https://support.google.com/analytics/answer/7579450
    quotes:
      - "By default, Google Analytics properties retain 2 months of data. To adjust this, go to Admin, then under Data collection and modification, click Data Retention."
  - url: https://support.google.com/analytics/answer/11202874
    quotes:
      - "Options: 2, 14 months"
      - "Options: 2, 14, 26, 38, and 50 months"
      - "Large and XL properties are limited to 2 months"
      - "XL properties: 2 months"
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Large if the property has collected and processed 25 billion or more events"
      - "XLarge if the property has collected and processed 250 billion or more events"
      - "These measurements are taken from the previous 31-day period"
  - url: https://support.google.com/analytics/answer/9358801
    quotes:
      - "When you export data to BigQuery, you own that data"
order: 5
---

The default is [[fact:google-analytics#retention_default]].[^2] Decide how much history you need for explorations when you create the property. You need the Editor role to change it.[^1]

1. Open [[fact:google-analytics#retention_path]].[^2]
2. Choose **Event data retention**. For year-over-year explorations on a standard property, select **14 months** if available and appropriate for your retention policy.[^3]
3. Click **Save**. It takes effect after 24 hours, and you can undo it until then.[^1]

A longer period covers data you already have, but not data already deleted. A shorter one removes the older data at the next monthly deletion.[^1]

## What is deleted

| | Affected |
|---|---|
| Explorations and funnel reports | Yes. Dates beyond the limit show nothing[^1] |
| Standard reports, including comparisons | No. They use stored totals[^1] |
| BigQuery export | No. You own that copy[^5] |
| Age, gender and interests | Always kept 2 months, whatever you choose[^1] |
| Google signals data | 26 months at most, or your setting if that is shorter[^1] |
| Google Ads figures in reports | The last 36 months only[^1] |

### Why an old month appears in Reports but disappears in Explore

Suppose it is October and you need to investigate a drop in January sales. The standard report can still show January totals even if detailed January events have expired.[^1] Check these in order.

1. Compare the dates available in the standard report with those in a [free-form exploration](doc:google-analytics/use/explorations#build-a-table).
2. Check the retention period. Increasing it now protects eligible records still present. It cannot recover deleted January events.[^1]
3. If you already exported events, look for January's daily tables in [BigQuery](doc:google-analytics/setup/bigquery-export). Check that the tables themselves have not expired.

## Options

- Free: 2 or 14 months.[^3]
- 360: 2, 14, 26, 38 or 50 months.[^3] User data and key events stop at 14.[^1]
- Very large properties are forced to 2 months.[^3] On the free version that starts at 25 billion events in 31 days, on 360 at 250 billion.[^4] Google emails administrators as the limit nears. Once it is reached, older detailed data is deleted permanently.[^1]

**Reset user data on new activity** restarts the retention period for the user identifier with each new event. It applies only to user-level data.[^1] A visit today can extend retention for the identifier without extending the life of January's individual events. Turn it off if your privacy policy promises a fixed period.

## If you need longer

Use the [BigQuery export](doc:google-analytics/setup/bigquery-export), and start it now, before the detail you want is deleted here. Keeping data longer also means your [privacy commitments](doc:concepts/consent-and-privacy/data-retention) apply to that copy.
