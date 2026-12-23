---
title: Limits
summary: GoSquared's monthly pageview quotas, 1,000 event and 1,000 property names per project, API rate limits, invitation limits, and how long data is kept.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/plans/
    quotes:
      - "100,000 pageviews."
      - "2.5 million pageviews."
      - "3 projects. What's a project?"
      - "20 projects. What's a project?"
      - "Unlimited team sharing."
      - "Unlimited Data Retention."
  - url: https://www.gosquared.com/support/articles/532634735-profiles-projects-pageviews
    quotes:
      - "If you exceed your limits, you will lose access to your Dashboard."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-events/
    quotes:
      - "Each GoSquared project can track up to 1000 custom events. Above this limit, events with new names will be ignored."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-properties/
    quotes:
      - "Each GoSquared project can track up to 1000 custom properties. Above this limit, properties with new names will be ignored."
  - url: https://www.gosquared.com/docs/rate-limits/
    quotes:
      - "The rate limit currently stands at 750 units per minute per user."
      - "Rate limits aren't reset, instead they are replenished continuously"
      - "The Tracking API is not rate limited, instead it's covered by your Account Limits."
      - "GoSquared dashboards use the API and therefore use your rate limit, but the cost of each function is divided by 8."
      - "HTTP 429 Too Many Requests status code and a Retry-After header"
      - "X-RateLimit-Remaining"
      - "X-RateLimit-Cost"
  - url: https://www.gosquared.com/support/articles/2232418-team-sharing
    quotes:
      - "if you have 10 or more pending invites"
  - url: https://www.gosquared.com/support/articles/1849191-customer-data-hub-faq
    quotes:
      - "GoSquared stores the sessions of all anonymous visitors for one month."
  - url: https://www.gosquared.com/docs/people/people/http/
    quotes:
      - "You can request a maximum of 250 results in one request."
  - url: https://www.gosquared.com/docs/tracking/ping/http/
    quotes:
      - "a ping must be received at least once every 30 seconds"
  - url: https://www.gosquared.com/support/articles/1647603-how-do-i-download-my-data
    quotes:
      - "You can download the data shown in any of the widgets in the Trends and Ecommerce dashboard."
      - "We do not normally allow users access to the raw data. However, we do review requests from time to time"
      - "You can use the Query Builder to generate CSV downloads from Now and Trends."
order: 2
---

| Limit | Value | Over it |
|---|---|---|
| Page views plus events a month | 100,000 to 2.5 million by [plan](doc:gosquared/admin/plans)[^1] | Dashboard locked until the next cycle or an upgrade[^2] |
| Projects | 3 to 20 by plan[^1] | Upgrade |
| Event names per project | [[fact:gosquared#name_limit]][^3] | New names ignored |
| Custom property names per project | 1,000[^4] | New names ignored |
| Pending team invitations | Blocked at 10[^6] | No new invitations until some are accepted or canceled |
| Team members | Unlimited[^1] | |
| Report retention | Unlimited[^1] | |
| Sessions of anonymous visitors | One month[^7] | Not available to add to a later profile |
| Live session without a ping | 30 seconds[^9] | Visitor drops off the live dashboard |

The name limits are easy to miss, because GoSquared's documentation mentions no warning when names start being dropped. Keep a list of the ones you use.

## API

The reporting APIs allow 750 units a minute per user. Each function costs a number of units, and the allowance refills continuously rather than on the minute. Over it, you get `429` with a `Retry-After` header.[^5]

The dashboards draw on the same allowance at one eighth of the cost, so a script using your own API key can use up what your dashboards need. Read `X-RateLimit-Cost` and `X-RateLimit-Remaining` on each response to pace it.[^5]

The People API returns at most 250 profiles a request.[^8] The tracking API has no rate limit; what it receives counts against the account's limits.[^5]

## Getting data out

Any Trends widget downloads as CSV, and GoSquared's Query Builder makes CSV files from Now and Trends without code. Raw data is not normally released, though GoSquared says it reviews requests.[^10]
