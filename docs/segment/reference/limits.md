---
title: Limits
summary: Event and batch sizes, rate limits, deduplication, retries, schema display caps and other numbers that decide whether Segment keeps or drops your data.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
  - https://www.twilio.com/docs/segment/connections/rate-limits
  - https://www.twilio.com/docs/segment/guides/duplicate-data
  - https://www.twilio.com/docs/segment/connections/destinations
  - https://www.twilio.com/docs/segment/connections/sources/schema/schema-unique-limits
  - https://www.twilio.com/docs/segment/connections/sources/debugger
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/privacy/user-deletion-and-suppression
  - https://www.twilio.com/docs/segment/segment-app/iam/concepts
  - https://www.twilio.com/en-us/products/connections/pricing
order: 4
---

## Sending

| Limit | Value | Over it |
|---|---|---|
| One event | [[fact:segment#event_size]] | `400 Bad Request` |
| One batch request | [[fact:segment#batch_size]], at most 2,500 events | Over 500 KB: `400`. Over 2,500 events: `200`, but the batch is dropped |
| Properties per event | 10,000 | The extra properties are dropped |
| `messageId` | 100 characters | |
| Rate per workspace | [[fact:segment#rate_limit]] | Queued, or refused with `429` and a `Retry-After` header |

Every other mistake, such as a missing user ID or a wrong write key, gets `200 OK` and disappears. Check the [Debugger](doc:segment/troubleshoot/debugging), not the response code.

## Duplicates

Segment drops an event whose `messageId` it saw within [[fact:segment#dedup_window]], and promises this for 99% of duplicates. The check is on the ID only, never on content. Warehouses remove later repeats of the same ID at load time. Two events with different IDs are never merged.

## Delivery to destinations

| What | Value |
|---|---|
| Retries from Segment to a cloud destination | Four hours, with growing gaps |
| Retries from Analytics.js to Segment | Up to 10 attempts; at most 100 events queued in the browser |
| When Segment may cut retries | More than 1,000 failing requests a second to one destination, or a failure rate over 50% for more than 72 hours |
| Replays of older data | Business plan, by request to support, within the [retention period](doc:segment/admin/data-retention) |

After four hours a failed event is gone from that destination. Device-mode destinations get no retries from Segment at all.

## Display caps

These hide data in the app but do not drop it.

| Where | Shows at most |
|---|---|
| Source **Schema** | 4,000 event names; 300 properties per event; 300 traits |
| **Debugger** | A sample of up to 500 recent events |

Once the schema is full, new events are still delivered but cannot be seen or [filtered](doc:segment/use/filter-data) there. Clear old entries under the source's **Settings → Schema Configuration → Clear Schema History**.

## Accounts

| Limit | Value |
|---|---|
| Seats | [[fact:segment#seats]] |
| Sources on Free | [[fact:segment#free_sources]] |
| Deletion requests | [[fact:segment#monthly_regulations]] |
| Login session | 7 days; 15 minutes in HIPAA-eligible workspaces |
