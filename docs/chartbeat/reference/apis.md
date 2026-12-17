---
title: APIs
summary: Chartbeat's APIs read data out (real-time top pages, historical queries, headline tests, conversion, Data Lab) with per-user API keys; there is no API to send data in.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.chartbeat.com/hc/en-us/articles/360045337214-Guide-to-Chartbeat-APIs
  - https://help.chartbeat.com/hc/en-us/articles/360036657754-Create-and-manage-API-keys
  - https://docs.chartbeat.com/cbp/api/real-time-apis
  - https://docs.chartbeat.com/cbp/api/historical-api
---

Data reaches Chartbeat only through its trackers: the web snippet, AMP, and the app SDKs. There is no server-side collection API. The APIs are for reading.

| API | Returns |
|---|---|
| Real-time | Live traffic: top pages, concurrents, engaged time, referrers; also video |
| Historical (Advanced Queries) | One-off and recurring queries over up to 13 months |
| Headline Testing | Test results, raw and summarized |
| Conversion | Top converting articles |
| Data Lab | Data Lab metrics |

The real-time limit is [[fact:chartbeat#realtime_api_limit]]. A common use is a "most read" module:

```text
https://api.chartbeat.com/live/toppages/v3/?apikey=YOUR_API_KEY&host=example.com
```

From Chartbeat's help centre (which shows it over plain HTTP); not run. Call it from your server, not the browser, so the key stays private.

## Keys

Each user creates their own keys under **Settings → API Keys**, choosing which APIs and sites a key can reach. A key never reaches more sites than its owner can see. Deleting a user removes all their records, so expect their keys to stop working; create production keys under an account that will outlast any one employee.
