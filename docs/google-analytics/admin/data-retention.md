---
title: Data retention
summary: GA4 deletes detailed data after two months unless you change it to 14. Standard reports are not affected, but explorations are.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/7667196
  - https://support.google.com/analytics/answer/7579450
  - https://support.google.com/analytics/answer/11202874
  - https://support.google.com/analytics/answer/11198161
order: 5
---

Change this on the day you create the property. You need the Editor role.

1. Open [[fact:google-analytics#retention_path]].
2. Set **Event data retention** to **14 months**.
3. Save. It takes effect after 24 hours.

A longer period covers data you already have, but not data already deleted.

## What is deleted

| | Affected |
|---|---|
| Explorations, and funnel reports | Yes. Dates beyond the limit show nothing |
| Standard reports, including comparisons | No. They use stored totals |
| BigQuery export | No. You own that copy |
| Age, gender and interests | Always kept 2 months, whatever you choose |
| Google signals data | 26 months at most |
| Google Ads figures in reports | The last 36 months only |

## Options

- Free: 2 or 14 months.
- 360: 2, 14, 26, 38 or 50 months. User data and key events stop at 14.
- Very large properties are forced to 2 months: above 25 billion events in 31 days on the free version, or 250 billion on 360. Google emails administrators first. The older data is then deleted permanently.

**Reset user data on new activity** restarts a person's clock at each visit, so regular visitors never expire. Turn it off if your privacy policy promises a fixed period.

## If you need longer

Use the [BigQuery export](doc:google-analytics/setup/bigquery-export), and start it now. It cannot recover the past. Keeping data longer also means your [privacy commitments](doc:concepts/consent-and-privacy/data-retention) apply to that copy.
