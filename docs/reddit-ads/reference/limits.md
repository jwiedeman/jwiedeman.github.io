---
title: Limits
summary: The numbers that constrain a Reddit Ads measurement setup, from CAPI rates and event age to deduplication timing and custom event visibility.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
  - https://ads-api.reddit.com/docs/v4/guides/programs/capi/verify-events
  - https://business.reddithelp.com/articles/Knowledge/event-deduplication
  - https://business.reddithelp.com/articles/Knowledge/supported-conversion-events
  - https://business.reddithelp.com/articles/Knowledge/conversion-access-token
  - https://business.reddithelp.com/articles/Knowledge/Web-Attribution-Overview
  - https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
order: 2
---

| Limit | Value |
|---|---|
| CAPI event age | Within [[fact:reddit-ads#capi_max_age]] of the event |
| CAPI rate | 1,000 requests and 10,000 events per second |
| Events per CAPI request | 1,000 |
| Test events | 10 per second, one event per request shown |
| Deduplication | Runs hourly; events must arrive within [[fact:reddit-ads#dedup_send_within]]; log kept 7 days |
| Session for session-based deduplication | Ends after 5 minutes without an event |
| Custom event name | 64 characters |
| Custom events shown in reports | [[fact:reddit-ads#custom_events_visible]] |
| Conversion access tokens | 25 per business |
| Attribution windows | 1, 7 or 28 days; view no longer than click |
| Ad group overspend | Up to 20% over budget |
| Target cost bidding eligibility | 200 events in 28 days for sales and leads, 120 for app promotion |
| Profile username | 3 to 20 characters, cannot be changed |

## Not published

We did not find a minimum budget, or how long Reddit keeps pixel and CAPI data, in Reddit's help center.
