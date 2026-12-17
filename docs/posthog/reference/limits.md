---
title: Limits
summary: PostHog's limits on request size, distinct ID length, browser capture rate, group types, invitations and history, and what happens when each is reached.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/api/capture
  - https://posthog.com/docs/api/capture-v1
  - https://posthog.com/docs/product-analytics/troubleshooting
  - https://posthog.com/docs/product-analytics/group-analytics
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/docs/data/events-retention
  - https://posthog.com/docs/billing/limits-alerts
order: 2
---

| Limit | Value | If reached |
|---|---|---|
| Legacy `/batch/` request | 20 MB | Rejected |
| Capture v1 request | 10 MB as sent, 50 MB decompressed | 413, nothing stored |
| Events per request | No limit beyond size | |
| `distinct_id` length | 200 characters | Legacy API: cut to 200 with a warning. Capture v1: event dropped |
| Browser capture rate | Average 10 events a second, bursts of 100 | Dropped in the browser, not retried; raise with `rate_limiting` |
| Group types per project | 5 | |
| Invitation lifetime | 3 days | Expires |
| Projects on Free | 1 | |
| Event history | [[fact:posthog#retention_free]] on Free; [[fact:posthog#retention_paid]] | Deleted at the monthly cleanup |
| Billing limit | Set by you per product | Ingestion stops after a grace period |

Problems with individual events show as **ingestion warnings** in PostHog (Data management), for example a shortened distinct ID, a refused merge, or events dropped by the browser rate limit.

PostHog documents no fixed cap on the number of event names or properties per project.
