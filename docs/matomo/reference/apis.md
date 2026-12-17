---
title: APIs
summary: Matomo has a Tracking HTTP API for sending data and a Reporting API that returns any report, setting or raw visit as JSON, XML, CSV or TSV; send token_auth by POST, never in a shared URL.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/api-reference/api
  - https://developer.matomo.org/api-reference/tracking-api
  - https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
  - https://matomo.org/changelog/matomo-6-0-0/
order: 4
---

| API | Endpoint | Use it to |
|---|---|---|
| Tracking HTTP API | `matomo.php` | Send hits. See [server-side collection](doc:matomo/setup/server-side) |
| Reporting API | `index.php?module=API` | Read reports, raw visits and settings; manage sites, goals and users |

Everything the interface shows comes from the Reporting API, so anything you can see you can also fetch. **Administration → Platform → API** lists every method available on your instance, including those added by plugins.

## Reporting API requests

A request names a method as `Module.action` and the usual report parameters:

```bash
curl -X POST "https://matomo.example.com/index.php" \
  -d module=API -d method=VisitsSummary.get \
  -d idSite=SITE_ID -d period=day -d date=yesterday \
  -d format=JSON -d token_auth=YOUR_TOKEN
```

This sample was not run against a live instance.

| Parameter | Values |
|---|---|
| `period` | `day`, `week`, `month`, `year`, `range` |
| `date` | `YYYY-MM-DD`, `today`, `yesterday`, `lastWeek`, `lastMonth`, `lastYear`, `lastN`, `previousN`, or two dates for a range |
| `format` | `json`, `xml`, `csv`, `tsv`, `html`, `rss`, `original` |
| `filter_limit` | Rows to return; 100 by default, `-1` for all |
| `segment` | A segment definition, such as `countryCode==de` |

Dates are in the website's time zone. To send several calls at once, use `API.getBulkRequest` with `urls[0]`, `urls[1]` and so on, each a URL-encoded query string.

## Raw data

`Live.getLastVisitsDetails` returns visits with all their actions, the same data as the Visits Log. It is the way to export raw data on Cloud, where there is no database access. It is limited by your [raw data retention](doc:matomo/admin/data-retention).

## Tokens

A token (`token_auth`) acts as its user. Create one under your personal **Security** settings, for a dedicated user with only the access the integration needs. Matomo recommends sending it in a POST body, and you can create tokens that only work with POST, so they never appear in server logs or browser history. From Matomo 6, a token can carry a lower access level than its owner, for example read-only for a dashboard tool.

Unauthenticated requests run as the anonymous user and only see sites shared publicly.
