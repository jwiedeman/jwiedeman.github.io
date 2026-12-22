---
title: "Limits"
summary: "Amplitude's limits on event types, properties, string length, ID length, request sizes, upload rates and charts, and what happens at each."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "Event types: 2,000. Event properties: 2,000. User properties: 1,000."
      - "These are defaults rather than hard ceilings."
      - "Data that Amplitude ingested while you were over the limit stays unqueryable."
      - "no limit on the number of event properties you can attach to a single event"
      - "Amplitude limits most property values to 1,024 characters"
      - "the array can grow to 10,000 characters"
      - "The default budget is 100,000 bytes for event properties and 20,000 bytes for user properties."
      - "Derived, lookup, and channel properties have a tighter cap of 1,000 distinct values."
      - "You can add up to 10 user segments to a chart."
      - "Daily 365 days"
      - "The breakdown data table lists the top 100 property values when you apply a group-by."
      - "Funnel Analysis 300 Retention Analysis 300"
      - "Event Segmentation 10,000"
      - "You can only reach it in raw data through CSV export or the Export API."
      - "An orange warning bar appears at the top of the page when you're within 10% of a limit"
      - "Contact Amplitude Support to request an increase for your project."
      - "new event types and properties take about 24 hours to appear"
      - "Events that exceed the per-project event type limit still count toward monthly volume."
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "Up to 2,000 events. Amplitude counts events after it decompresses a gzip-encoded body."
      - "30 events per second for each user_id or device_id, averaged over a rolling 30-second window."
      - "If your project exceeds its limit of 50,000 events per second, wait 60 seconds before you resend events."
      - "with no more than 10 events in each request"
      - "send no more than 100 requests per second and 1,000 events per second"
      - "Overrides the default minimum length of 5 for user_id & device_id fields."
      - "request size exceeds 1 MB"
      - "Amplitude removes the ID value from the event"
      - "Amplitude drops device IDs of all zeros and returns an error on the request"
      - "Object depth may not exceed 40 layers."
      - "You can track up to 5 unique group types and 10 total group values per event."
      - "Amplitude continues to ingest events, but may drop user property updates for that user."
      - "on the same device_id (if the event has a device_id value) in each app within the past 7 days"
  - url: https://amplitude.com/docs/apis/analytics/batch-event-upload
    quotes:
      - "1,000 events per second, averaged over 30 seconds"
      - "The JSON serialized payload must not exceed 20MB in size."
      - "The limit per batch is 2,000 events."
  - url: https://amplitude.com/docs/data/data-backfill
    quotes:
      - "A user or device can send at most 500K events in the last 24 hours at any given time."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
    quotes:
      - "localStorage holds at most 1,000 unsent events."
      - "After flushMaxRetries (default 5) attempts, the SDK drops the event."
      - "sets keepalive on requests with bodies of 16 KB or less"
  - url: https://amplitude.com/docs/admin/account-management/manage-your-api-keys-and-secret-keys
    quotes:
      - "You can have a maximum of 50 active keys."
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "Free 1 year Plus 2 years Growth 7 years Enterprise 7 years"
order: 2
---

## In a project

| Limit | Value | At the limit |
|---|---|---|
| Event types | 2,000 | Stored and billed, but cannot be queried[^1] |
| Event properties | 2,000 | Cannot be queried[^1] |
| User properties | 1,000 | Cannot be queried[^1] |
| Properties on one event | No limit[^1] | |
| Levels of nesting in a property | 40[^2] | |
| Groups on one event | 5 types, 10 values[^2] | The rest are not tracked |
| Active keys | 50[^6] | |
| History | [[fact:amplitude#retention_by_plan]][^7] | |

The first three are defaults, and support can raise them. A warning bar appears within 10% of a limit. If you delete event types to get back under it, new ones take about a day to appear, and whatever arrived while you were over stays out of reach in charts. It can still be exported.[^1]

The usual cause is a value inside the name, such as `Viewed Product 1842`. Put the value in a property.

## Values and IDs

| Limit | Value | At the limit |
|---|---|---|
| Property value | [[fact:amplitude#string_limit]] | Cut off[^1] |
| Array built with `append` or `prepend` | 10,000 characters | Cut off[^1] |
| Property with splitting turned on | 100,000 bytes on an event, 20,000 on a user, by default | Cut off[^1] |
| User ID and device ID | At least [[fact:amplitude#min_id_length]] | The ID is removed. An event left with no ID can be rejected. `min_id_length` lowers the minimum[^2] |
| Device ID of all zeros | Not accepted | Error[^2] |
| `insert_id` memory | 7 days on the same device ID | A later repeat counts again[^2] |

## Uploads

| Limit | HTTP V2[^2] | Batch[^3] |
|---|---|---|
| Events in a request | 2,000, or 10 on the Free plan | 2,000 |
| Request size | 1 MB | 20 MB |
| One user or device | 30 events a second, averaged over 30 seconds | 1,000 events a second, averaged over 30 seconds |
| One project | 50,000 events a second. Free plan: 1,000 events and 100 requests | |

A request that is too large gets a 413 and one that is too fast gets a 429. [Server-side collection](doc:amplitude/setup/server-side#limits-and-retries) covers what to do about each.

On both, a user or device can send at most 500,000 events in any 24 hours.[^4] A user whose properties change more than 1,800 times an hour keeps their events, but some property changes may be dropped.[^2]

## Browser SDK

- The unsent queue holds 1,000 events across page loads. More than that are not saved.
- An event is dropped after five failed uploads.
- A request over 16 KB is not protected when the page closes.[^5]

## Charts

A chart takes 10 user segments, and a daily chart covers at most 365 days. The table under a chart lists the top 100 values. A CSV export holds 10,000 groups from an event segmentation chart, but only 300 from a funnel or retention chart. Menus for derived, lookup and channel properties offer 1,000 values.[^1]
