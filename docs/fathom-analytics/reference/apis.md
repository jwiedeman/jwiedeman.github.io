---
title: API
summary: Fathom's REST API at api.usefathom.com/v1 manages sites, events and milestones and returns aggregated reports; it cannot record page views or events, every call counts toward your pageview allowance, and keys are scoped by access level.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/api
  - https://usefathom.com/api/v1/authentication
  - https://usefathom.com/api/v1/rate-limits
  - https://usefathom.com/api/v1/reports
  - https://usefathom.com/docs/features/api
  - https://usefathom.com/pricing
order: 1
---

Base address `https://api.usefathom.com/v1`, with an `Authorization: Bearer YOUR_API_TOKEN` header. Fathom publishes an OpenAPI file at `usefathom.com/api/openapi.json`.

| Group | Does |
|---|---|
| Account | Account and token details |
| Sites | List, get, create, update, delete sites |
| Events | List events, set an event's currency, delete events |
| Milestones | Annotations on reports |
| Reports | **Aggregation** (custom reports) and **Current visitors** |

There is no endpoint to send page views or events, so the API cannot replace the script for server-side or app tracking.

## Keys

Create keys in **Settings → API**. Each has an access level:

| Access | Can |
|---|---|
| Full access | Everything, including creating and deleting sites |
| Read all sites | Read stats for every site, including future ones |
| Read some sites | Read stats for up to 1,000 chosen sites |
| Manage some sites | Read stats and change or delete events on up to 1,000 sites; cannot delete a site |

Keys are shown once. Disable stops a key at once and can be reversed; delete needs the key disabled first. Keys created by a team Admin belong to the team and survive the Admin leaving.

## Aggregation reports

The aggregation endpoint takes an `entity` (`pageview` or `event`), the site, a list of `aggregates`, and optional grouping by date or by a field, filters and a time zone. Grouped results default to 500 rows and stop at 1,000, with no pagination. Reporting on events by their old goal code is deprecated (sunset date September 24, 2026 in Fathom's headers); use `site_id` with `entity_name`.

## Limits and cost

Fathom applies an hourly request limit and a concurrency limit per account, across all endpoints, and answers `429` with a `Retry-After` header when you exceed them. Fathom's rate-limit page gives the current numbers. Every API request also counts toward your monthly pageview allowance, so a dashboard tool that polls often costs money.
