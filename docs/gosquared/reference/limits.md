---
title: Limits
summary: GoSquared's monthly pageview quotas, 1,000 event and 1,000 property names per project, API rate limits, invitation limits and retention.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/plans/
  - https://www.gosquared.com/support/articles/532634735-profiles-projects-pageviews
  - https://www.gosquared.com/docs/javascript-tracking-code/track-events/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-properties/
  - https://www.gosquared.com/docs/rate-limits/
  - https://www.gosquared.com/support/articles/2232418-team-sharing
  - https://www.gosquared.com/support/articles/1647603-how-do-i-download-my-data
order: 2
---

| Limit | Value | Over it |
|---|---|---|
| Pageviews (page views plus events) a month | 100,000 to 2.5 million by plan | Dashboard locked until the next cycle or an upgrade |
| Projects | 3 to 20 by plan | Upgrade |
| Event names per project | [[fact:gosquared#name_limit]] | New names ignored |
| Custom property names per project | 1,000 | New names ignored |
| Reporting API | 750 units a minute per user, refilled continuously | `429` with `Retry-After` |
| Tracking API | No rate limit; counts toward the pageview quota | |
| Pending team invitations | 10 | No new invitations |
| Team members | Unlimited | |
| Data retention | Unlimited on current plans | |

Dashboards also draw on the reporting API limit, at one eighth of the cost per call. API responses carry `X-RateLimit-Cost`, `X-RateLimit-Remaining`, `X-RateLimit-Limit` and `X-RateLimit-Full` headers.

## Getting data out

- CSV download from any Trends or Ecommerce widget.
- Contacts export from the People dashboard's Actions menu.
- The Now, Trends, People and Account APIs.

Raw hit-level data is not normally available.
