---
title: Limits
summary: Woopra's documented limits, from 5 million events and 24 months of data on Pro to 50 triggers, 200 event schemas and 3,000 API calls a day, plus the ways to get data out.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.woopra.com/pricing
    quotes:
      - "beginning at 5 million events per month"
      - "Woopra stores your data for 24 months"
      - "We currently offer 50 seats by default"
      - "If you exceed your quota, Woopra will continue collecting your data. Overage fees will apply"
      - "Data Warehouse Sync"
  - url: https://docs.woopra.com/docs/triggers
    quotes:
      - "Woopra limits the number of triggers to 50. Please contact support if you require more than 50 different triggers."
  - url: https://docs.woopra.com/docs/configuring-your-schema
    quotes:
      - "Those limits are currently at 200 user property schemas, and 200 event schemas."
  - url: https://docs.woopra.com/reference/intro-http-apis
    quotes:
      - "300 per minute, 600 per hour and 3000 per day."
      - "Rate limited requests will receive a status code of 429"
      - "The only supported version currently is version 3.10."
      - "The Woopra RESTish APIs use the HTTP Basic Authorization Scheme."
      - "from the Access Keys tab in the Member's Area"
  - url: https://docs.woopra.com/reference/intro-http-tracking
    quotes:
      - "Request could not be processed within 300 ms due to load, so it has been queued."
      - "Tracking data is logged, but triggers are not run, and interface is locked out. Upgrade to see your data."
      - "There is no limit on the number of the parameters, as long as your browser can handle the size of the resulting GET request."
      - "sending events older than your data retention window will result in an apparent loss of those events"
      - "Sending future timestamps will not work reliably."
      - "The data will not show up in the Woopra UI until the timestamp has passed"
  - url: https://docs.woopra.com/docs/data-loader-overview
    quotes:
      - "Select the interval for which to check for changes. You can set this as low as 1 minute."
  - url: https://docs.woopra.com/reference/profilesreport
    quotes:
      - "This is used to maintain consistent data when pulling more than 1000 records."
  - url: https://docs.airis.appier.com/reference/report-api
    quotes:
      - "This API allows up to 20 report exports to be queued per project."
  - url: https://docs.woopra.com/docs/quota-history
    quotes:
      - "you must be logged in as the owner of the account. Navigate to the project dropdown, then select your organization name. From there click quota history."
  - url: https://docs.woopra.com/reference/export-logs
    quotes:
      - "Export Woopra logs as JSON separated lines, each line contains an entire session (visit)."
      - "Log files are rotated at midnight PST."
      - "X-Woopra-NextFile and X-Woopra-NextPos"
  - url: https://docs.woopra.com/docs/trends
    quotes:
      - "You can download the report in various formats: CSV, CSV (raw), PDF or HTML."
  - url: https://docs.airis.appier.com/reference/data-query-api-intro
    quotes:
      - "Click your name in the top right corner and click My Profile and open the Developer tab."
order: 2
---

| Limit | Value |
|---|---|
| Events on Pro | From [[fact:woopra#pro_events]][^1] |
| Data kept on Pro | [[fact:woopra#pro_retention]][^1] |
| Seats on Pro | [[fact:woopra#pro_seats]], more on request[^1] |
| Triggers | 50 per project, more on request[^2] |
| Schemas | 200 for events and 200 for user properties[^3] |
| REST API | 300 calls a minute, 600 an hour, 3,000 a day per project, then `429`[^4] |
| Report exports by API | 20 queued per project (from the AIRIS reference)[^8] |
| Time to process a tracking request | 300 ms. After that it is queued and answered with `202`[^5] |
| Properties per event | None stated, but it must fit in one GET request[^5] |
| Data Loader check for new rows | Every minute at most[^6] |

The longer windows are the ones you meet. A dashboard that refreshes ten reports every minute uses all of the hour's calls, and the whole day's in five hours.

## Over the event quota

Two Woopra pages disagree. The pricing page says collection continues and you pay overage.[^1] The API reference says requests get `402`, the data is logged, triggers stop and the interface locks until you upgrade.[^5] Ask which applies to your contract, because the second breaks anything that depends on triggers.

Only the account owner can check. Open the project menu, choose your organization, then **Quota history**.[^9]

## Old and future dates

An event dated before your retention window is accepted, but you will never see it. Future dates do not work reliably. At best the event stays out of reports until its time comes.[^5] A wrong time zone in a server job is enough to cause this.

## Get data out

- **Reports.** Download as CSV, raw CSV, PDF or HTML.[^11]
- **Report API.** Version 3.10, with HTTP Basic authentication. Create the key in the **Access Keys** tab of the Member's Area.[^4] For AIRIS, create it under your name → **My Profile** → **Developer**.[^12] Beyond 1,000 rows of a profile report, reuse the snapshot ID from the first response so the pages stay consistent.[^7]
- **Raw visits.** `/logs/export` returns one JSON object per visit, one file per day. Days are split at midnight Pacific time, not your project's time zone. Each response carries `X-Woopra-NextFile` and `X-Woopra-NextPos` headers for the next call.[^10]
- **Warehouse sync.** Enterprise only.[^1]

Pro has no copy of anything past its retention, so if you need year-over-year comparisons beyond that, run the raw export daily from the start.
