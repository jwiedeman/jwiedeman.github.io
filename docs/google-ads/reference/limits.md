---
title: Limits
summary: Google Ads caps on campaigns, ad groups, ads, manager accounts, audiences and data uploads, with the delays that affect measurement.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/6372658
  - https://support.google.com/google-ads/answer/7526520
  - https://support.google.com/google-ads/answer/2472738
  - https://developers.google.com/ads/blog/posts/2025/02/update-to-customer-match-membership
  - https://support.google.com/google-ads/answer/6386790
  - https://support.google.com/google-ads/answer/7014069
  - https://support.google.com/google-ads/answer/7012522
  - https://support.google.com/google-ads/answer/3123169
order: 3
---

## Account objects

| Item | Limit |
|---|---|
| Campaigns per account, active and paused | 10,000 |
| Performance Max campaigns per account | 100 |
| Ad groups per campaign | 20,000 (100 for Local and App campaigns) |
| Ad group targeting items (keywords and other targets) per ad group | 20,000 |
| Ad group targeting items per account | 5 million |
| Campaign targeting items per account | 1 million |
| Negative keywords per campaign | 10,000 |
| Enabled responsive search ads per ad group | 3 |
| Active text and other non-image ads per ad group | 50 |
| Image ads per ad group | 300 |
| Ads per account, active and paused | 4 million |
| Shared budgets per account | 11,000 |
| New accounts created | 2,500 per week |

Google did not publish a limit on conversion actions per account in the pages we checked.

## Manager accounts

| Item | Limit |
|---|---|
| Depth of a hierarchy | 6 levels |
| Non-manager accounts linked to one manager | Depends on spend over the last 12 months; 50 with no spend; never more than 85,000, counting canceled accounts |
| Managers per account in one hierarchy | 1 |

## Measurement

| Item | Limit |
|---|---|
| Click-through window | Up to [[fact:google-ads#click_window_max]], depending on source |
| Click ID cookies | [[fact:google-ads#cookie_lifetime]] |
| Transaction ID | [[fact:google-ads#transaction_id_length]] |
| Wait after creating an import action | [[fact:google-ads#upload_wait]] |
| Offline import look-back per run | 90 days for files, 14 days for databases and CRMs |
| Enhanced conversion adjustments by API | Within 24 hours of the conversion |
| Data manager connections | 100 per account |
| Reporting delay | [[fact:google-ads#reporting_delay]] |

## Audiences

| Item | Limit |
|---|---|
| Membership duration of a data segment | 540 days at most; 30 days by default |
| Customer Match membership | 540 days since April 7, 2025; refresh lists or they shrink |
| Segment unused in targeting | Closed after 540 days, and can be reopened |
