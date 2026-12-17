---
title: Limits
summary: Pendo's limits on Track Events, property size and names, event age, deletion requests, invitations, retention and the free plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/360032294151-Track-Events
  - https://support.pendo.io/hc/en-us/articles/360032294291-Configure-Track-Events
  - https://support.pendo.io/hc/en-us/articles/13857784403611-Bulk-delete-accounts-and-visitors-through-the-API
  - https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
  - https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
  - https://www.pendo.io/pricing/
  - https://support.pendo.io/hc/en-us/articles/360032202751-Anonymous-visitors
order: 2
---

| Limit | Value | If exceeded |
|---|---|---|
| Named Track Events per app | [[fact:pendo#track_event_limit]] | Deleted ones do not count |
| Track Event properties | [[fact:pendo#track_properties_limit]] for the whole `properties` object | "event properties JSON too large" |
| Event property map, other events | 25 KB by default | Replaced by a system property named `error` |
| Property name | Under 32 characters; letters, numbers, underscores | |
| Distinct values of a Track Event property | Keep under 50,000 (guidance) | Slow reports |
| Track Event timestamp | No older than 7 days | Not processed |
| Bulk deletion | 500 visitors or accounts per request, about one request a second | Errors |
| Deletion completion | Up to 21 days | |
| Invitations | 10 emails per invite | |
| Raw event retention | [[fact:pendo#raw_retention]] | Deleted |
| Free plan | [[fact:pendo#free_mau]]; 12 months shown in the interface | |
| Anonymous browser data | Expires after 100 days of inactivity (identity mapping) | New anonymous ID |
| Session replays | 30 days (90 with extended retention) | Deleted |
