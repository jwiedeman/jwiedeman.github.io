---
title: Limits
summary: Amplitude's limits on event types, properties, string length, ID length, upload rates, request sizes and history, and what happens when each is reached.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/data/limits-and-quotas
  - https://amplitude.com/docs/apis/analytics/http-v2
  - https://amplitude.com/docs/apis/analytics/batch-event-upload
  - https://amplitude.com/docs/data/data-backfill
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
  - https://amplitude.com/docs/admin/billing-use/plans-and-billing
order: 2
---

| Limit | Value | If reached |
|---|---|---|
| Event types per project | 2,000 (default; Support can raise) | Stored and billed, but not queryable |
| Event properties per project | 2,000 | Same |
| User properties per project | 1,000 | Same |
| Properties on one event | No limit | |
| String values | [[fact:amplitude#string_limit]] | Truncated |
| Appended user property arrays | 10,000 characters | Truncated |
| User ID, device ID length | At least [[fact:amplitude#min_id_length]] | Event rejected |
| All-zero device IDs (limited ad tracking) | Not accepted | Event rejected |
| HTTP V2 request | 2,000 events (10 on Free), under 1 MB | 413 |
| HTTP V2 per user or device | 30 events a second over 30 seconds | 429 |
| HTTP V2 per project | 50,000 events a second | 429 |
| Batch API request | 2,000 events, 20 MB | 413 |
| Batch API per user or device | 1,000 events a second | 429 |
| Events per user or device per 24 hours | 500,000 | Throttled |
| User property updates per user | 1,800 an hour | Updates may be dropped |
| Duplicate window for `insert_id` | 7 days | Later repeats counted |
| Browser SDK offline queue | 1,000 events in localStorage | Extra events not saved |
| Browser SDK retries | 5 per event | Event dropped |
| Data history | [[fact:amplitude#retention_by_plan]] | Deleted |
| Derived, lookup and channel property values in menus | 1,000 distinct | Rest not offered in menus |
| User segments on a chart | 10 | |

Amplitude shows an orange warning in project settings within 10% of an instrumentation limit and red once past it. Data ingested while over a limit stays unqueryable even after you get back under.
