---
title: Limits
summary: Woopra's event quota and overage rule, 24-month retention on Pro, 50 seats, timestamp rules, the 300 ms queueing threshold, and the documented APIs for getting data out.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.woopra.com/pricing
  - https://docs.woopra.com/reference/intro-http-tracking
  - https://docs.woopra.com/docs/queued-events
  - https://docs.woopra.com/docs/quota-history
  - https://docs.woopra.com/reference/export-logs
  - https://docs.woopra.com/reference/profile-delete
  - https://docs.woopra.com/docs/triggers
order: 2
---

| Limit | Value |
|---|---|
| Events included on Pro | From [[fact:woopra#pro_events]] |
| Over the quota | Data keeps being collected and overage is billed. The tracking API can also answer `402`, after which triggers stop and the interface locks until you upgrade |
| Data retention | [[fact:woopra#pro_retention]] on Pro; custom on Enterprise |
| Seats | [[fact:woopra#pro_seats]] on Pro; more on request |
| Processing within | 300 ms, or the request is queued (`202`) and browser script triggers may not run |
| Trigger response | Woopra aims to run triggers within 200 ms |
| Event timestamps | Milliseconds; past dates accepted, future dates unreliable |

Only the account owner can see the quota history: open the project menu, choose your organization, then **Quota History**.

## Getting data out

Woopra's REST API (version 3.10 in its reference) uses HTTP Basic authentication and offers trend, funnel, retention and profile reports, one profile's activity, profile edit and delete, and `/logs/export`, which returns raw visits as one JSON object per line. Data warehouse sync is an Enterprise feature.

Data older than the retention period is deleted, so export what you need to keep.
