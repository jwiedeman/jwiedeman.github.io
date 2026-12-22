---
title: Server-side collection
summary: Send hits from a server or device with the Edge Network API, the Data Insertion API (one hit at a time) or the Bulk Data Insertion API (CSV batches), and add offline totals with Data Sources.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/api/overview.md
    quotes:
      - 'You typically use the Experience Platform Edge Network API to collect data server-side'
      - 'like IoT devices, set-top boxes, desktop applications'
      - 'when you require sensitive data to be collected securely and authenticated across the network'
      - 'That service controls whether and how data is sent to Adobe Analytics.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/import/c-data-insertion-api/c-data-insertion-api.md
    quotes:
      - 'Data Insertion API calls are made one event at a time.'
      - 'Bulk Data Insertion API accepts CSV formatted files containing event data, one event per row.'
      - 'If you are working on a new implementation of server-side collection, Adobe recommends using the Bulk Data Insertion API.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/import/bulk-data-insertion-api/bulk-data-insert.md
    quotes:
      - 'Ingesting historical data from a previous analytics system'
      - 'Data collection from devices that have only intermittent connectivity to the internet.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/import/data-sources/overview.md
    quotes:
      - 'information on transactions that occurred outside of your site'
      - 'using a tab-delimited text file'
      - 'You upload the text file to an FTP site Adobe provides, along with an accompanying `.fin` file.'
      - 'Those metrics for each dimension item are then increased accordingly.'
      - 'it does not link online and offline data together'
      - 'which allows you to create data sources and upload data without using the product UI or an FTP location'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/import/data-sources/transactionid.md
    quotes:
      - 'any available dimensions within the "snapshot" are automatically appended to the data source row'
      - 'They do not impact or change the online hit.'
      - 'Primary examples include product returns, booking cancellations, or outcomes from call center interactions.'
      - 'The online data must be collected and processed first.'
      - 'the data is treated like a summary data source'
      - 'you must first enable it in [General Account Settings]'
      - 'Transaction IDs collected from online hits expire after 25 months.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/import/data-sources/full-processing-eol.md
    quotes:
      - 'On 25 March 2021, Adobe prevented new full processing data sources connections from being created. On 31 January 2022, all full processing data services were deactivated.'
      - 'A visitor identification column, a `pageName` (or link equivalent), `reportSuiteID`, `timestamp`, and `userAgent`.'
      - 'requires rows within files to be sorted in chronological order'
  - url: https://developer.adobe.com/analytics-apis/docs/1.4/guides/eol/
    quotes:
      - 'if you use the 1.4 Data Sources or Classifications APIs to enhance your data, you must migrate those workflows to the Adobe Analytics 2.0 APIs'
      - 'Data Insertion API: Send event data one hit at a time'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
    quotes:
      - 'If multiple identifiers are present in a hit, only the first method is used.'
      - 'Visits your site on different devices. One unique visitor is counted per device.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
    quotes:
      - 'the value never changes'
      - 'are treated as a separate visitor'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/timestamp.md
    quotes:
      - 'Do not use this variable if your report suite is not explicitly configured to accept timestamped hits.'
      - 'that data is permanently lost'
      - 'Valid timestamp formats include [ISO 8601]'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - 'Timestamped hits received at or near real-time can take up to 15 minutes. Hits received with a timestamp of yesterday can take up to 2 hours.'
      - 'up to a cap of approximately 24 hours'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
    quotes:
      - 'Data Sources does not support event serialization or de-duplication.'
order: 13
---

Use server-side collection for things the browser cannot see or should not send: refunds, call-center orders, set-top boxes, back-end events, or historical data from another system.

| Method | Sends | Use it for |
|---|---|---|
| **Edge Network API** | Events to a datastream, which forwards them to Analytics[^1] | Servers and devices, especially if the data also goes to other Adobe products or must be authenticated[^1] |
| **Data Insertion API** | One hit per request[^2] | Simple hits sent as they happen |
| **Bulk Data Insertion API (BDIA)** | CSV files, one hit per row[^2] | Batches, history, and devices that store events offline.[^3] Adobe recommends it over the Data Insertion API for new work[^2] |
| **Data Sources** | Summary rows, or rows matched to an earlier hit by transaction ID[^4] | Offline totals, returns, call-center outcomes[^4][^5] |

The request formats are in Adobe's developer docs for [the Analytics collection APIs](https://developer.adobe.com/analytics-collection-apis/) and [the Edge Network API](https://developer.adobe.com/data-collection-apis/docs/).

## Join server hits to browser visitors

A server hit joins a visitor's journey only if it carries the same visitor ID as the browser's hits: the ECID, read in the browser and passed to your server, or the same custom `visitorID` used on every hit. A hit with a different ID is counted as a different visitor.[^8][^9] See [visitor identity](doc:adobe-analytics/setup/identity).

A bulk file row needs a visitor ID, a page name or link, the report suite ID, a timestamp and a user agent. Sort the rows by time, or persistence and attribution go wrong.[^6]

## Timestamps

Hits sent later than they happened need a timestamp, in ISO 8601 or Unix seconds. The report suite must first be configured to accept timestamped hits. If it is not, Adobe discards the hit permanently.[^10]

Timestamped hits take up to 15 minutes to process when sent in near real time, up to 2 hours when dated yesterday, and up to about 24 hours when older.[^11]

## Data Sources

Data Sources has two kinds left:

- **Summary**: you give a date, a dimension value and metric values, for example cost per campaign code, and Adobe adds them to that value's totals. Nothing ties them to visitors.[^4]
- **Transaction ID**: an uploaded row with the same ID as an earlier online hit (`s.transactionID`) takes over that hit's eVars, tracking code, marketing channel and similar values. Your refund or call outcome is then credited like the original order. The online hit itself does not change. It must be processed first, or the row is treated as summary data. Turn the feature on in **General Account Settings**; IDs expire after 25 months.[^5]

Files are tab-delimited text, uploaded with a `.fin` file to an FTP location Adobe provides. An API can replace the FTP upload.[^4] The old 1.4 version of that API is shut down, so scripts must use the 2.0 API.[^7] Data Sources rows are not deduplicated by event serialization.[^12]

Full-processing Data Sources, which created whole hits, closed to new connections on March 25, 2021 and was deactivated on January 31, 2022. The Bulk Data Insertion API replaces it.[^6]
