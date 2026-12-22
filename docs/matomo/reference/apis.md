---
title: APIs
summary: Matomo has a Tracking HTTP API for sending data and a Reporting API that returns reports, settings and raw visits as JSON, XML, CSV or TSV. Send token_auth by POST, never in a shared URL.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.matomo.org/api-reference/api
    quotes:
      - 'request any analytics reports from Matomo, for one or several websites and for any given date and period and in any format (CSV, JSON, XML, etc.)'
      - 'Management APIs to create, update and delete websites, users, user privileges'
      - 'in your Matomo instance under Administration => Platform => API'
      - 'Can be any of: day, week, month, year or range. All reports are returned for the dates based on the website''s time zone.'
      - 'magic keywords = today, yesterday, lastWeek, lastMonth or lastYear'
      - 'returns the last X periods before today'
      - 'By default, only the top 100 rows are returned. Set to -1 to return all rows.'
      - 'tsv (tab-separated values, similar to CSV but loads properly in Excel)'
      - 'original; to fetch the original PHP data structure'
      - 'This feature allows you to call several API methods with one HTTP request'
      - 'each request must be URL Encoded'
      - 'the output is sent in UTF-16LE encoding. If set to 0, then the output will be sent encoded in UTF-8.'
      - 'Unique visitors and users are excluded'
      - 'the columns are not added when totals=0, when the report has no dimension'
      - 'these columns change the header and column count, so pass percent_of_total=0 to keep the previous output'
      - 'You can create authentication tokens in the Administration area under Administration => Personal => Security => Auth tokens.'
      - 'You should never share a URL that includes a token_auth with another person'
      - 'it is recommended to create tokens that are only valid for POST requests'
      - 'the request works because the statistics are public (the anonymous user has a view access to the website)'
      - 'getLastVisitsDetails" will return extensive RAW data for each visit'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'To track page views, events, visits, you have to send an HTTP request (GET or POST) to your Tracking HTTP API endpoint'
  - url: https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
    quotes:
      - 'In both Matomo Cloud and Matomo On Premises, raw data can be immediately exported any time from the API interface.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/lang/en.json
    quotes:
      - 'have the same permissions as your regular user login'
      - 'Choose the highest permission this token should be able to use.'
      - 'Only allow secure requests'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'Give each auth token its own access level, so a token can be read-only instead of inheriting everything its owner can do'
      - 'column for each metric in API responses and every export format'
order: 4
---

| API | Endpoint | Use it to |
|---|---|---|
| Tracking HTTP API[^2] | `matomo.php` | Send hits. See [server-side collection](doc:matomo/setup/server-side) |
| Reporting API[^1] | `index.php?module=API` | Read reports and raw visits; manage sites, goals and users |

**Administration → Platform → API** lists the methods of your own instance, with example calls.[^1]

## Reporting API requests

A request names a method as `Module.action` and the usual report parameters:

```bash
curl -X POST "https://matomo.example.com/index.php" \
  -d module=API -d method=VisitsSummary.get \
  -d idSite=SITE_ID -d period=day -d date=yesterday \
  -d format=JSON -d token_auth=YOUR_TOKEN
```

This sample was not run against a live instance.

The parameters you will use most:[^1]

| Parameter | Values |
|---|---|
| `period` | `day`, `week`, `month`, `year`, `range` |
| `date` | `YYYY-MM-DD`, `today`, `yesterday`, `lastWeek`, `lastMonth`, `lastYear`, `lastN`, `previousN`, or two dates for a range |
| `format` | `json`, `xml`, `csv`, `tsv`, `html`, `rss`, `original` (PHP data, for calls inside Matomo) |
| `filter_limit` | Rows to return; 100 by default, `-1` for all |
| `segment` | A segment definition, such as `referrerName==twitter.com` |

Dates are in the website's time zone. To send several calls at once, use `API.getBulkRequest` with `urls[0]`, `urls[1]` and so on, each a URL-encoded query string.[^1]

## Three things that break exports

- **Missing rows.** Without `filter_limit=-1` you get the top 100.[^1] Reports are also [cut off when they are built](doc:matomo/reference/limits#report-row-limits), and no parameter brings those rows back.
- **New columns in Matomo 6.** Reports broken down by a dimension gained a percent-of-total column next to most metrics, in every format.[^5] Unique visitors and users have none.[^1] A script that reads CSV columns by position will read the wrong ones. Add `percent_of_total=0` to get the old layout.[^1]
- **Unreadable CSV.** CSV and TSV come in UTF-16LE. Add `convertToUnicode=0` for UTF-8.[^1]

## Raw data

`Live.getLastVisitsDetails` returns visits with all their actions.[^1] It works on both Cloud and On-Premise,[^3] and on Cloud, where you have no database access, it is the way to export raw data. It reaches back as far as your [raw data is kept](doc:matomo/admin/data-retention).

## Tokens

A token (`token_auth`) has the same permissions as its user.[^4] Create one under **Administration → Personal → Security → Auth tokens**,[^1] for a dedicated user with only the access the integration needs. From Matomo 6 you can also give a token a lower access level than its owner, for example read-only for a dashboard tool.[^5]

Send it in a POST body. A token in a URL ends up in logs and browser history, and anyone who gets the URL can use it. **Only allow secure requests** makes a token that works no other way.[^4] Matomo recommends it.[^1]

Requests without a token see only sites whose reports are public, meaning the anonymous user has View.[^1]
