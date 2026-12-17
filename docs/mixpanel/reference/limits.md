---
title: Limits
summary: Mixpanel's size, count and rate limits for events, properties, requests, names and history, and what happens when each is exceeded.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/reference/limits
  - https://docs.mixpanel.com/reference/import-events
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
  - https://docs.mixpanel.com/docs/privacy/end-user-data-management
  - https://docs.mixpanel.com/docs/privacy/gdpr-compliance
  - https://docs.mixpanel.com/docs/tracking-best-practices/hot-shard-limits
order: 2
---

| Limit | Value | If exceeded |
|---|---|---|
| Event size | 1 MB uncompressed JSON | Rejected |
| Properties per event | [[fact:mixpanel#properties_per_event]] | Rejected by `/import` |
| Property name or string value | 255 characters | Truncated |
| Nested objects | 255 keys, 3 levels deep | Rejected by `/import` |
| List properties | 255 items | Rejected by `/import` |
| Distinct event names per project | 5,000 (soft) | Still stored, but not indexed or offered in menus |
| Distinct event properties per project | 5,000 (soft) | Same |
| `/import` batch | [[fact:mixpanel#import_batch]] | Rejected |
| `/import` rate | 2 GB a minute, about 30,000 events a second | 429; back off and retry |
| Age of events via SDK or `/track` | [[fact:mixpanel#track_window]] | Not ingested; use `/import` |
| Event time | After 1971, no more than 1 hour ahead | Rejected |
| Events per `distinct_id` per day | 200,000 | Renamed `$hotshard_events` (see below) |
| Event history | [[fact:mixpanel#event_retention]] | Deleted |
| Invitations | About 10 per hour per email domain | Delayed |
| GDPR deletion or export | 2,000 IDs per request | Split the file |

Browser requests sent by GET carry data in the address and hit much lower size limits than these. Mixpanel suggests POST if large events fail.

There is no cap on the number of events, only on the bill; see [plans](doc:mixpanel/admin/plans).

## Hot shards

A single `distinct_id` may have at most 200,000 events per event date (1 million per group ID with Group Analytics). Beyond that, the rest of that day's events for the ID are renamed `$hotshard_events` and lose their `distinct_id`; the originals are kept in `mp_original_event_name` and `mp_original_distinct_id`. The usual cause is a test ID or placeholder shared by many people.
