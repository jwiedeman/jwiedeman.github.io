---
title: Server-side events
summary: The v2 server API creates users and events from your backend, attached to a live session or standing alone; events count against a monthly quota of 500,000 on paid plans and 5,000 on the free plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/7403241175191
  - https://developer.fullstory.com/server/getting-started/
  - https://developer.fullstory.com/server/events/create-events/
  - https://developer.fullstory.com/overview/limits/
  - https://help.fullstory.com/hc/en-us/articles/360020624654
order: 8
---

Use the server API for what the browser never sees: payment gateway responses, back-office changes, store purchases, CRM or support events. All calls go to `https://api.fullstory.com` with an API key, and are routed to your account's US or EU data center.

| Endpoint | Does |
|---|---|
| `POST /v2/events`, `POST /v2/events/batch` | Create one event, or import many |
| `POST /v2/users`, `POST /v2/users/batch` | Create or update users, including people never seen in a session |
| `GET`, `DELETE /v2/users` | Find or [delete](doc:fullstory/admin/delete-data) a user |

## In a session or outside it

An event tied to a session, either named explicitly or by asking for the user's most recent session, appears in that session's replay timeline. One with no session is still searchable and usable in metrics and segments, but does not show in replay. Send events for one session close together in time: a session that collects too many over a long period hits an internal limit and further events for it are rejected with `session_page_limit_exceeded`.

## Quotas

| Plan | Server events per month |
|---|---|
| Business, Advanced, Enterprise | 500,000 |
| Free | 5,000 |

Enterprise and Advanced plans can buy more. When the quota runs out, the API answers `429` with `quota_exceeded` and no `Retry-After`; retrying will not help until the cycle resets. Ordinary rate limits also return `429`, with a `Retry-After` header giving the seconds to wait.

## Moving from v1

v1 endpoints that set user properties and events are being replaced by the v2 endpoints above. v2 drops type suffixes on property names (`plan_str` becomes `plan`), and a uid once set through the server API cannot be changed.
