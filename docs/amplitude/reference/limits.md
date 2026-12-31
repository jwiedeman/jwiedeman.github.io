---
title: "Limits and quotas"
summary: "By default an Amplitude project holds 2,000 event types, 2,000 event properties and 1,000 user properties. The Free plan includes 2 million events a month. Also covers string length, IDs, request sizes, upload rates and charts."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "you can find it in Settings > Organization Settings > Plans & Billing"
      - "Your plan or signed agreement sets it"
      - "resets the count to zero on the first of each month"
      - "Amplitude alerts admins by email and in-product when a paid account reaches 80%, 90%, 100%, and 110% of its limit."
      - "If you're a non-paying customer and you exceed your monthly limit three times, Amplitude blocks your account."
      - "View current usage at Settings > Organization settings > Projects, then select a project."
      - "The CSV download limit for Download users from the microscope is 1 million rows."
      - "These limits apply to Metric Explorer and Event Segmentation charts."
      - "Hourly 7 days"
      - "Weekly 52 weeks Monthly 36 months Quarterly 12 quarters"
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
  - url: https://amplitude.com/pricing
    quotes:
      - "The Free plan includes 2 million events and 10,000 session replays per month, unlimited seats, and unlimited feature flags."
      - "Up to 700K MTU / 70M EV"
order: 2
---

By default an Amplitude project can hold 2,000 event types, 2,000 event properties and 1,000 user properties.[^1] The number of events a month depends on the plan: [[fact:amplitude#free_events]] on Free, up to 70 million on Plus.[^8]

## Monthly event quota

| Plan | Events a month |
|---|---|
| Free | [[fact:amplitude#free_events]][^8] |
| Plus | Up to 70 million, or 700,000 tracked users[^8] |
| Growth, Enterprise | Set in your agreement[^1] |

The count returns to zero on the first of each month. Admins get warnings from 80% of the limit. A Free account that goes over three times is blocked.[^1] Your own quota is shown in [[fact:amplitude#billing_path]].[^1] [Plans](doc:amplitude/admin/plans#when-you-go-over) covers the cost of going over and which events count.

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

The first three are defaults, and support can raise them. To see how close a project is, open [[fact:amplitude#projects_path]] and select it.[^1] A warning bar appears within 10% of a limit. If you delete event types to get back under it, new ones take about a day to appear, and whatever arrived while you were over stays out of reach in charts. It can still be exported.[^1]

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

An Event Segmentation or Metric Explorer chart takes 10 user segments. An hourly chart covers at most 7 days, a daily one 365 days, a weekly one 52 weeks, a monthly one 36 months and a quarterly one 12 quarters. The table under a chart lists the top 100 values. A CSV export holds 10,000 groups from an event segmentation chart, but only 300 from a funnel or retention chart. A list of users downloaded from the microscope holds 1 million rows. Menus for derived, lookup and channel properties offer 1,000 values.[^1]
