---
title: "Limits and quotas"
summary: Size, naming and rate limits for sending events to Mixpanel and reading them back, and what happens when you pass each one.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/data-structure/events-and-properties
    quotes:
      - 'Each event must be smaller than 1MB of uncompressed JSON; larger events are rejected.'
      - 'Each event can have up to 255 properties. Event property names/values can be at most 255 characters in length (longer names are truncated).'
      - 'We have a soft limit of 5000 distinct event names.'
      - 'those event names will not be indexed and will not appear in our autocomplete menus'
      - 'We also have a soft limit of 5000 distinct event properties per project.'
      - 'sending the data through the GET protocol which would have a much lower size limit'
      - 'We don''t have a limit on the total number of events you can send to Mixpanel'
  - url: https://docs.mixpanel.com/reference/import-events
    quotes:
      - 'We accept up to 2000 events and 10MB uncompressed per request.'
      - 'before 1971-01-01 or more than 1 hour in the future'
      - 'we have a rate limit of 2GB of uncompressed JSON/minute or ~30k events per second'
      - 'max nesting depth is 3'
      - 'fewer than 255 elements'
      - 'Each event must have fewer than 255 properties.'
      - 'We truncate all strings down to 255 characters.'
  - url: https://docs.mixpanel.com/docs/data-structure/user-profiles
    quotes:
      - 'Each User Profile can contain up to 2000 properties.'
      - 'Attempts to add more than 2000 user properties for a user profile will fail.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'Events with timestamps older than 5 days will not be ingested.'
  - url: https://docs.mixpanel.com/docs/data-structure/property-reference/data-type
    quotes:
      - 'integers are exact only up to 2^53'
      - 'Limits of a List property: Event Property = 8KB, User Profile Property = 256KB'
      - 'String properties have a limit of 255 bytes.'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/hot-shard-limits
    quotes:
      - '200K events per distinct_id per event date'
      - '1M events per group identifier per event date'
      - 'event will be changed to $hotshard_events'
      - 'The original event name will be preserved under a property called mp_original_event_name'
      - 'The original value will be preserved under a property called mp_original_distinct_id'
      - 'An email is sent to organization owners and the specific project''s owners to alert them of the hot shard.'
  - url: https://docs.mixpanel.com/reference/rate-limits
    quotes:
      - 'The /flags endpoint is rate limited to 500 requests per minute per IP address.'
      - 'This limit applies only to client-side SDKs.'
      - 'Getting a 429 response code from our API means that you have reached our rate-limit.'
order: 2
---

Mixpanel accepts events of up to 1 MB with [[fact:mixpanel#properties_per_event]] properties.[^1] The server endpoint `/import` takes [[fact:mixpanel#import_batch]].[^2]

## Sending events

| Limit | Value | If you pass it |
|---|---|---|
| Event size | 1 MB of uncompressed JSON | Rejected[^1] |
| Properties per event | [[fact:mixpanel#properties_per_event]][^1] | Rejected by `/import`, which asks for fewer than 255[^2] |
| Property names and text values | 255 characters | Cut off[^1][^2] |
| Whole numbers | Exact up to 9,007,199,254,740,992 (2^53) | Rounded, so send long numeric IDs as text[^5] |
| List property on an event | 8 KB[^5] and fewer than 255 items[^2] | Rejected by `/import` |
| Nested objects | 3 levels deep[^2] | Rejected by `/import` |
| Event names per project | 5,000 (soft) | Still stored, but missing from menus[^1] |
| Event properties per project | 5,000 (soft) | Same[^1] |
| Properties per user profile | 2,000 | Adding more fails[^3] |
| Age of an event through the SDK or `/track` | [[fact:mixpanel#track_window]] | Not stored.[^4] Use [`/import`](doc:mixpanel/setup/server-side) |
| Event time through `/import` | 1971 to one hour ahead | Rejected[^2] |
| `/import` batch | [[fact:mixpanel#import_batch]][^2] | Rejected |
| `/import` rate | 2 GB a minute, about 30,000 events a second | 429; wait and retry[^2] |
| Feature-flag requests from client-side SDKs | 500 a minute per IP address | 429[^7] |

The text limit is why long page addresses and error messages arrive cut short. Mixpanel gives it as 255 characters in one place[^1] and 255 bytes in another,[^5] so text in non-Latin scripts may be cut sooner.

If large events fail from an older library, check whether it sends by GET, which has a much lower size limit than POST.[^1]

There is no cap on the total number of events,[^1] only on [what they cost](doc:mixpanel/admin/plans). Limits on deletions are under [data retention](doc:mixpanel/admin/data-retention).

## Hot shards

One `distinct_id` can have 200,000 events per event date. With Group Analytics, one group can have 1 million.[^6]

After that, every further event for that ID on that day is renamed `$hotshard_events` and loses its `distinct_id`. The originals are kept in `mp_original_event_name` and `mp_original_distinct_id`. Mixpanel emails the organization and project Owners.[^6]

No real person sends that many events. Look for a test account, a script, or `identify()` called with [one fixed value for everybody](doc:mixpanel/setup/user-id).
