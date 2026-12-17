---
title: Server-side collection
summary: Send hits from a server or device with the Edge Network API, the Data Insertion API (one hit at a time) or the Bulk Data Insertion API (CSV batches), and add offline totals with Data Sources.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/api/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/import/c-data-insertion-api/c-data-insertion-api.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/import/bulk-data-insertion-api/bulk-data-insert.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/import/data-sources/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/import/data-sources/full-processing-eol.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/timestamp.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
order: 13
---

Use server-side collection for things the browser cannot see or should not send: refunds, call-center orders, kiosks, set-top boxes, back-end events, or historical data from another system.

| Method | Sends | Use it for |
|---|---|---|
| **Edge Network API** | XDM events to a datastream, which forwards to Analytics like the Web SDK does | New server work, especially if the data also goes to Experience Platform. Supports authenticated requests |
| **Data Insertion API** | One hit per HTTP request, in AppMeasurement's variable names | Simple, real-time server hits for an AppMeasurement-style implementation |
| **Bulk Data Insertion API (BDIA)** | CSV files, one hit per row | Batches, backfills, devices that store events offline. Adobe recommends it over the Data Insertion API for new work |
| **Data Sources** | Summary rows (date, dimension, metrics) or rows matched to an earlier hit by transaction ID | Ad spend, offline conversions, call-center totals |

Each hit sent by the first three is a server call, like a browser hit. They are described in Adobe's developer docs at [developer.adobe.com/analytics-collection-apis](https://developer.adobe.com/analytics-collection-apis/) and [the Edge Network API docs](https://developer.adobe.com/data-collection-apis/docs/).

## Join server hits to browser visitors

A server hit only joins a visitor's journey if it carries the same visitor ID: the ECID read from the browser and passed to your server, or the same custom `visitorID` used everywhere. Otherwise each server hit becomes a one-hit visitor and inflates visits. See [visitor identity](doc:adobe-analytics/setup/identity).

## Timestamps

Hits sent later than they happened need a timestamp. The report suite must allow it: **Timestamps optional** is turned on in the **Timestamps configuration** admin page and cannot be turned off there afterwards. Do not mix timestamps with `visitorID` on a suite set to timestamps optional; Adobe warns against it.

Timestamped hits are slower to appear: up to 15 minutes when sent in near real time, up to 2 hours when dated yesterday, and up to about 24 hours for older data.

## Data Sources

Data Sources has two kinds left:

- **Summary**: you give a date, a dimension value and metric values, for example cost per campaign code, and Adobe adds them to that value's totals. Nothing ties them to visitors.
- **Transaction ID**: rows that attach offline values to an earlier online hit with the same `s.transactionID`, such as the final value of a lead. The online hit must be processed first; otherwise the row is treated as summary data.

Files are tab-delimited text, uploaded with a `.fin` file to an FTP location Adobe provides. Full-processing Data Sources, which created whole hits, stopped being offered in March 2021 and were deactivated on January 31, 2022. Adobe's Data Sources API is documented under the 1.4 API, which Adobe shut down on August 31, 2026; check with Adobe before building on it. Data Sources rows are not deduplicated by event serialization. In data feeds they appear with their own `hit_source` values, which is why raw counts can differ from Workspace.
