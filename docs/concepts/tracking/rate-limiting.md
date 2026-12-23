---
title: "Rate limits"
group: "Pipelines and APIs"
order: 7
summary: "How analytics and ad APIs count your calls, where each one reports what is left, and how to stay under the limit instead of retrying into it."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.rfc-editor.org/rfc/rfc6585.html
    quotes:
      - "The 429 status code indicates that the user has sent too many requests in a given amount of time"
      - "MAY include a Retry-After header indicating how long to wait before making a new request"
      - "this specification does not define how the origin server identifies the user, nor how it counts requests"
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "The Retry-After field value can be either an HTTP-date or a number of seconds to delay after receiving the response."
  - url: https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/
    quotes:
      - "This document defines the RateLimit-Policy and RateLimit HTTP header"
      - "Active Internet-Draft"
  - url: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
    quotes:
      - "If you exceed your primary rate limit, you will receive a 403 or 429 response, and the x-ratelimit-remaining header will be 0."
      - "Continuing to make requests while you are rate limited may result in the banning of your integration."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/quotas
    quotes:
      - "Standard Property Limit Analytics 360 Property Limit"
      - "Quotas apply to Analytics Properties and are measured in tokens, concurrent requests, and server errors."
      - "Core Tokens Per Project Per Property Per Hour 14,000 140,000"
      - "Core Tokens Per Property Per Day 200,000 2,000,000"
      - "Core Concurrent Requests Per Property 10 50"
      - "If a project exhausts its server error quota for a property, the API blocks all requests from that project to that property."
  - url: https://developers.google.com/google-ads/api/docs/best-practices/quotas
    quotes:
      - "2,880 API operations per day against production accounts"
      - "Operations with Basic access level"
      - "Unlimited API operations per day against both test and production accounts"
      - "per developer token, with limits varying by access level"
      - "15,000 API operations per day against both test and production accounts"
      - "Mutate requests are limited to 10,000 operations per request"
  - url: https://developers.facebook.com/docs/graph-api/overview/rate-limiting/
    quotes:
      - "A whole number expressing the percentage of calls made by your app over a rolling one hour period."
      - "Endpoints that receive enough requests from your app will include a X-App-Usage"
      - "if CPU or total time limits are exceeded, the app or user may be throttled"
      - "Marketing API and Instagram Platform requests are subject to Business Use Case (BUC) Rate Limit"
      - "rate limited using the BUC logic include an X-Business-Use-Case-Usage"
  - url: https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits
    quotes:
      - "Calls to the GraphQL Admin API are limited based on calculated query cost"
      - "Limits are enforced with a leaky bucket: your quota refills continuously"
      - "This data is returned under the extensions key."
      - "Shopify refunds the difference"
      - "they don't have the max cost limits or rate limits that single queries have"
  - url: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
    quotes:
      - "there are still clusters of calls"
      - "present a substantial decrease in client work and server load"
---

An API that refuses you for calling too often normally answers `429 Too Many Requests`. It may add a `Retry-After` header with the time to wait.[^1] Obey it if it is there. It can hold a number of seconds or a date,[^2] and code that expects only a number breaks on the second form.

The standard leaves everything else open: who is counted, and what.[^1] That is why two APIs with the same "limit" can behave so differently.

## What each platform counts

| API | Unit | Where to see what is left |
|---|---|---|
| Google Analytics Data API | Tokens per property. A standard property allows 200,000 a day and 14,000 an hour per project, with 10 requests at a time[^5] | [GA4 limits](doc:google-analytics/reference/limits) |
| Google Ads API | Operations per day for each developer token: 2,880 on live accounts with Explorer access, 15,000 with Basic, no daily limit with Standard. One write request holds at most 10,000[^6] | [Google Ads limits](doc:google-ads/reference/limits) |
| Meta Graph API | Calls over a rolling hour, plus processing time[^7] | `X-App-Usage` header, as percentages. It appears only after enough calls. Marketing API calls are limited separately and use `X-Business-Use-Case-Usage`[^7] |
| Shopify GraphQL Admin API | Cost points in a bucket that refills all the time[^8] | `extensions` in the response body[^8] |
| GitHub REST API | Requests | `x-ratelimit-remaining` header. Refusals can be `403` as well as `429`[^4] |

Three things follow from the table:

- **Fewer calls may not help.** Where cost is counted, one large request can use more of the allowance than several small ones. Ask for fewer fields and shorter ranges.
- **The limit may be shared.** Google counts per property as well as per project, so another agency's dashboard can use up part of your client's allowance.
- **Errors can cost you too.** In the Google Analytics Data API, repeated server errors can block your project from that property.[^5]

There is no common header yet. An IETF draft proposes `RateLimit` and `RateLimit-Policy`, but it is still a draft.[^3]

## Wait properly

When there is no `Retry-After`, double the pause after each failure, set a maximum, and add randomness. Without the random part, all the jobs that failed together come back together. Amazon's simulation showed calls still arriving in clusters with plain doubling, and far less load once it was randomized.[^9] [Retries](doc:concepts/infrastructure/retry-strategies) covers the pattern in general.

Give up after a fixed number of tries and record what was not fetched. Do not keep hammering: GitHub warns that it may ban an integration that continues while limited.[^4] Waiting a few seconds is also useless against a daily limit. Stop the job and resume it after the reset.

## Avoid the limit in the first place

1. **Fetch once, read many times.** Copy the data to a table on a schedule and point the dashboards there. A dashboard that queries the API for every viewer spends the allowance again each time it is opened.
2. **Use bulk routes.** An export may have its own allowance: Shopify's bulk operations are free of the cost and rate limits on single queries.[^8] For raw GA4 data, use the [BigQuery export](doc:google-analytics/setup/bigquery-export) in place of thousands of reports.
3. **Spread the work.** Jobs that all start at midnight compete with one another. Put them in one queue with a fixed pace.
4. **Slow down early.** Read the remaining allowance on each response and pause at, say, 80% use.
5. **Fetch only what changed.** See [syncing platforms](doc:concepts/tracking/data-sync).

A gap in a report that starts at the same hour each day is often this problem in disguise: the allowance ran out and the job hid the error.
