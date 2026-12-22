---
title: Limits
summary: Matomo does not sample, but it folds the tail of large reports into an "Others" row (after 500 rows for most reports), ends a visit after 30 minutes of inactivity, and on Cloud caps sites, users, goals and raw data by plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/config/global.ini.php
    quotes:
      - 'datatable_archiving_maximum_rows_standard = 500'
      - 'datatable_archiving_maximum_rows_actions = 500'
      - 'datatable_archiving_maximum_rows_actions_flat = 10000'
      - 'datatable_archiving_maximum_rows_subtable_actions = 100'
      - 'datatable_archiving_maximum_rows_referrers = 1000'
      - 'datatable_archiving_maximum_rows_subtable_referrers = 50'
      - 'datatable_archiving_maximum_rows_events = 500'
      - 'datatable_archiving_maximum_rows_subtable_events = 500'
      - 'datatable_archiving_maximum_rows_site_search = 500'
      - 'datatable_archiving_maximum_rows_custom_dimensions = 1000'
      - 'datatable_archiving_maximum_rows_products = 10000'
      - 'datatable_archiving_maximum_rows_userid_users = 50000'
      - 'page_maximum_length = 1024;'
      - 'visit_standard_length = 1800'
      - 'create_new_visit_when_campaign_changes = 1'
      - 'create_new_visit_when_website_referrer_changes = 0'
      - 'create_new_visit_after_midnight = 1'
      - 'create_new_visit_after_x_actions = 10000'
      - 'time_before_today_archive_considered_outdated = 900'
      - 'enable_browser_archiving_triggering = 1'
  - url: https://matomo.org/faq/how-to/faq_54/
    quotes:
      - 'When these limits are reached, some data may be aggregated into an Others row.'
      - 'For existing installations that upgraded to Matomo 6, the new Page report archiving process is disabled by default'
      - 'Previously archived reports retain their existing row limits.'
      - 'Matomo can only restore rows from periods for which the underlying raw data is still available.'
      - 'High row limits can significantly increase archiving time, memory usage, database storage'
      - 'By default, the standard limit is 500 rows.'
  - url: https://matomo.org/faq/cloud/default-row-limits-for-matomo-cloud-reports/
    quotes:
      - 'Default: 50,000 rows for the Page URL, Page title, Entry pages and Exit pages reports.'
      - 'Default: 500 rows for the Downloads and Outlinks reports. Configurable up to 1,000 rows.'
      - 'Default: 500 rows for the Site Search keywords report. Configurable up to 2,500 rows in most cases.'
      - 'Default: 500 rows for Event reports (Categories, Actions, and Names). Configurable up to 1,000 rows.'
      - 'Default: 10,000 rows for the User ID report. Configurable up to 20,000 rows.'
      - 'Maximum limit: 1,000 rows for each configured dimension.'
      - 'Overall report row limit: 500 rows'
      - 'enforced default limits that cannot be changed directly by users'
  - url: https://matomo.org/faq/how-to/faq_81/
    quotes:
      - 'entering them in the Excluded Parameters list for this website, in Administration > Websites > Manage'
      - 'it will only affect data going forward'
  - url: https://matomo.org/faq/general/faq_146/
    quotes:
      - 'Stores a unique visitor ID. Cookie First-party website analytics 13 months'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - 'we only use visitorId if it was generated max 180 seconds ago'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'must be a 16 characters hexadecimal string'
      - 'dimension[1-999] - A Custom Dimension value'
      - 'If you set cdt to a datetime older than 24 hours then token_auth must be set.'
      - 'Must be a float or integer value (numeric), not a string.'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'is more than a day in the future or more than twenty years old with 400'
  - url: https://developer.matomo.org/api-reference/api
    quotes:
      - 'By default, only the top 100 rows are returned. Set to -1 to return all rows.'
  - url: https://matomo.org/pricing/
    quotes:
      - 'No data sampling'
      - 'Websites 30 Custom Team members 30 Custom Segments 100 Custom Goals 150 Custom Custom Metrics 100'
      - 'Custom Dimensions 30 Custom Raw data retention 24 months'
      - 'Tag Manager 30 containers'
      - 'Custom Reports 100'
      - 'Contact us for custom pricing and allowances.'
  - url: https://matomo.org/faq/general/faq_43/
    quotes:
      - 'Monthly counts are available upon request for subscriptions under 300,000 monthly hits.'
      - 'Unique Visitor counts are not available for yearly or custom date ranges.'
      - 'It does not calculate Unique Visitors for year or custom ranges unless specifically enabled.'
  - url: https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
    quotes:
      - 'Raw data arrives constantly and is available immediately.'
  - url: https://matomo.org/changelog/matomo-4-0-0/
    quotes:
      - 'are now truncated after 4096 characters (more info) and referrer urls to 1500 characters'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/core/Tracker/PageUrl.php
    quotes:
      - '$clean = substr($string, 0, $limit);'
  - url: https://matomo.org/faq/general/faq_113/
    quotes:
      - 'cannot be enabled for months, years, or custom date ranges'
order: 2
---

## Report row limits

When archiving builds a report, it keeps the top rows and folds the rest into one row labelled **Others**.[^2] The raw data is untouched, but the report cannot show the detail. The defaults differ between On-Premise[^1] and Cloud:[^3]

| Report | On-Premise | Cloud | On-Premise setting |
|---|---|---|---|
| Most reports | [[fact:matomo#standard_row_limit]] | 500 | `datatable_archiving_maximum_rows_standard` |
| Pages and page titles, new Matomo 6 installs | 10,000 | 50,000 | `datatable_archiving_maximum_rows_actions_flat` |
| Downloads, outlinks | 500 | 500, up to 1,000 on request | `datatable_archiving_maximum_rows_actions` |
| Rows inside each folder of those | 100 | 100, up to 200 on request | `datatable_archiving_maximum_rows_subtable_actions` |
| Referrers (top level / inside each) | 1,000 / 50 | Not published | `datatable_archiving_maximum_rows_referrers`, `..._subtable_referrers` |
| Events (top level / inside each) | 500 / 500 | 500 / 500; the top level up to 1,000 on request | `datatable_archiving_maximum_rows_events`, `..._subtable_events` |
| Site search keywords | 500 | 500, up to 2,500 on request | `datatable_archiving_maximum_rows_site_search` |
| Custom dimensions | 1,000 | 1,000 | `datatable_archiving_maximum_rows_custom_dimensions` |
| Products | 10,000 | Not published | `datatable_archiving_maximum_rows_products` |
| User IDs | 50,000 | 10,000, up to 20,000 on request | `datatable_archiving_maximum_rows_userid_users` |

An On-Premise instance upgraded from Matomo 5 does not get the new page limit. It keeps 500 pages and 100 per folder until you set `datatable_archiving_maximum_rows_actions_flat` yourself.[^2]

On-Premise owners raise limits in `config.ini.php`, at the cost of slower archiving and bigger tables. Reports already built keep the old limit until they are invalidated and archived again, which needs the raw data.[^2] Cloud customers cannot change limits themselves and have to ask support.[^3]

If you hit "Others" often, the usual cause is a URL or event name with unique values in it, such as session IDs. Fix the data, or add the parameter to **Excluded Parameters** in [[fact:matomo#websites_path]]. That only affects new hits.[^4]

## Visits

| Limit | Default |
|---|---|
| A visit ends after inactivity of | [[fact:matomo#session_timeout]] (`visit_standard_length`)[^1] |
| A new visit starts at midnight | Yes (`create_new_visit_after_midnight`)[^1] |
| A new visit starts when the campaign changes | Yes (`create_new_visit_when_campaign_changes`)[^1] |
| A new visit starts when another website referrer arrives | No (`create_new_visit_when_website_referrer_changes`)[^1] |
| Actions in one visit before a new one is forced | 10,000 (`create_new_visit_after_x_actions`)[^1] |
| Visitor cookie lifetime | [[fact:matomo#visitor_cookie]][^5] |
| Cross-domain link parameter valid for | 180 seconds[^6] |

## Unique visitors

| | Day, week | Month | Year, custom range |
|---|---|---|---|
| On-Premise[^11] | Yes | Yes | Only if you turn it on |
| Cloud[^11] | Yes | On request, under 300,000 hits a month | No |

Matomo's documentation disagrees with itself on the Cloud months: another FAQ says they cannot be turned on.[^15] Ask support before you rely on them.

## Tracking requests

| Limit | Value |
|---|---|
| Visitor ID format | Exactly 16 hexadecimal characters[^7] |
| Custom dimension IDs | 1 to 999[^7] |
| Hits in the past without a token | Up to 24 hours old[^7] |
| Custom hit times rejected with a 400 error (Matomo 6) | More than a day in the future, or over 20 years old[^8] |
| Event value | Must be a number[^7] |
| Page titles, page URLs | Cut to 1,024 bytes (`page_maximum_length`)[^1][^14] |
| Event names and categories | Cut after 4,096 characters[^13] |
| Referrer URLs | Cut after 1,500 characters[^13] |

## Reporting API

`filter_limit` returns the top 100 rows unless you set it; `-1` returns all.[^9]

## Cloud plan limits

The Business plan allows 30 websites, 30 users, 150 goals, 100 segments, 30 custom dimensions, 100 custom reports and 30 Tag Manager containers, and keeps raw data for [[fact:matomo#cloud_raw_retention]]. Higher limits are sold as custom plans.[^10] See [Plans and pricing](doc:matomo/admin/plans).

## Freshness

Today's reports are rebuilt when someone opens them, at most every 15 minutes, by default on On-Premise.[^1] Once you turn that off in favor of a cron job, they are as fresh as its last run. The Visits Log reads raw data and is current at once.[^12]
