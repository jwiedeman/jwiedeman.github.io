---
title: Limits
summary: Matomo does not sample, but it truncates large reports into an "Others" row (500 rows by default for most reports), ends a visit after 30 minutes of inactivity, and on Cloud caps sites, users, goals and raw data by plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
  - https://matomo.org/faq/how-to/faq_54/
  - https://matomo.org/faq/cloud/default-row-limits-for-matomo-cloud-reports/
  - https://matomo.org/pricing/
  - https://developer.matomo.org/api-reference/tracking-api
  - https://developer.matomo.org/api-reference/api
order: 2
---

## Report row limits

When archiving builds a report, it keeps the top rows by visits and folds the rest into one row labelled **Others**. The raw data is untouched, so the detail is not lost, but the report cannot show it. These are the On-Premise defaults in `global.ini.php`, per report and per period:

| Report | Rows kept | Setting |
|---|---|---|
| Most reports | [[fact:matomo#standard_row_limit]] | `datatable_archiving_maximum_rows_standard` |
| Pages, downloads, outlinks (top level) | 500 | `datatable_archiving_maximum_rows_actions` |
| Pages, rows inside each folder | 100 | `datatable_archiving_maximum_rows_subtable_actions` |
| Page reports on new Matomo 6 installs | 10,000 | `datatable_archiving_maximum_rows_actions_flat` |
| Referrers (top level / inside each) | 1,000 / 50 | `datatable_archiving_maximum_rows_referrers`, `..._subtable_referrers` |
| Events (top level / inside each) | 500 / 500 | `datatable_archiving_maximum_rows_events`, `..._subtable_events` |
| Site search keywords | 500 | `datatable_archiving_maximum_rows_site_search` |
| Custom dimensions | 1,000 | `datatable_archiving_maximum_rows_custom_dimensions` |
| Products | 10,000 | `datatable_archiving_maximum_rows_products` |
| User IDs | 50,000 | `datatable_archiving_maximum_rows_userid_users` |

On-Premise owners can raise them in `config.ini.php` at the cost of slower archiving and bigger tables; reports already built keep the old limit until they are invalidated and archived again. Cloud uses managed limits that customers cannot change. If you hit "Others" often, the usual cause is a URL or event name with unique values in it, such as session IDs or search terms. Fix the data, or exclude the query parameters in the website settings.

## Visits

| Limit | Default |
|---|---|
| A visit ends after inactivity of | [[fact:matomo#session_timeout]] (`visit_standard_length`) |
| A new visit starts at midnight in the website's time zone | Yes (`create_new_visit_after_midnight`) |
| A new visit starts when the campaign changes | Yes (`create_new_visit_when_campaign_changes`) |
| A new visit starts when another website referrer arrives | No (`create_new_visit_when_website_referrer_changes`) |
| Visitor cookie lifetime | [[fact:matomo#visitor_cookie]] |
| Cross-domain link parameter valid for | 180 seconds |

## Tracking requests

| Limit | Value |
|---|---|
| Visitor ID format | Exactly 16 hexadecimal characters |
| Custom dimension IDs | 1 to 999 |
| Hits in the past without a token | Up to 24 hours old |
| Event value | Must be numeric |

## Reporting API

`filter_limit` returns the top 100 rows unless you set it; `-1` returns all. Periods are `day`, `week`, `month`, `year` and `range`.

## Cloud plan limits

The standard Cloud plan allows 30 websites, 30 users, 150 goals, 100 segments, 30 custom dimensions, 100 custom reports and 30 Tag Manager containers, and keeps raw data for [[fact:matomo#cloud_raw_retention]]. Higher limits are sold as custom plans. See [Plans and pricing](doc:matomo/admin/plans).

## Freshness

Reports for today are rebuilt at most every 15 minutes when browser archiving is on (the `time_before_today_archive_considered_outdated` setting, 900 seconds), and as often as your cron job runs otherwise. The Visits Log and real-time widgets read raw data and are current within seconds.
