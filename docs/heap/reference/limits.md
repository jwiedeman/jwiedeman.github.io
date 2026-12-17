---
title: Limits
summary: Heap's limits on names, property sizes, identities, server request rates, batch sizes, sessions, history and cookies.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.heap.io/docs/api-reference
  - https://developers.heap.io/reference/track-1
  - https://developers.heap.io/reference/bulk-track
  - https://developers.heap.io/reference/user-deletion
  - https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data
  - https://help.heap.io/hc/en-us/articles/37271837236113-Data-history
  - https://help.heap.io/hc/en-us/articles/37271939081617-What-cookies-does-Heap-set-and-what-are-they-used-for
  - https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
order: 2
---

| Limit | Value |
|---|---|
| Custom event name | 255 characters |
| Property key | Under 512 characters |
| Property value | Under 1,024 characters |
| Array property on server events | Joined with `||`, 1,024 characters |
| Identity | Under 255 characters, case-sensitive |
| Server Track rate | 30 requests per 30 seconds per identity per `app_id` |
| Bulk Track | 1,000 events per request |
| User deletion API | 10,000 users per request |
| Element hierarchy | Last element dropped past 1,024 characters |
| Web session | Ends after [[fact:heap#session_timeout]] |
| Free plan | [[fact:heap#free_sessions]] |
| History in the app | [[fact:heap#history_by_plan]] |
| Heap cookies | 13 months minus one day |
| Invitations | Valid one month |

Heap does not publish a cap on the number of defined events or properties.
